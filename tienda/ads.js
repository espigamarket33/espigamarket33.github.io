/*
 * Tienda Loca – adaptador de anuncios / ads adapter.
 *
 * Hoy NO hay ninguna red de anuncios configurada: showRewarded() y
 * showInterstitial() responden "no hay anuncio" y el juego oculta los botones
 * de recompensa. Los anuncios con recompensa son SIEMPRE opcionales.
 *
 * Para activar un proveedor más adelante:
 *   1) Carga el script oficial del proveedor en index.html (no incluido hoy).
 *   2) Cambia ADS_CONFIG.provider a 'monetag' o 'crazygames' y llena sus datos.
 *
 * Monetag (Telegram Mini App SDK): su script define una función global
 *   window['show_' + zoneId]() que devuelve una Promise (resuelve al terminar
 *   el anuncio con premio). Ej.: <script src="//libtl.com/sdk.js"
 *   data-zone="ZONE_ID" data-sdk="show_ZONE_ID"></script>
 * CrazyGames SDK v3: <script src="https://sdk.crazygames.com/crazygames-sdk-v3.js">
 *   y se usa window.CrazyGames.SDK.ad.requestAd('rewarded'|'midgame', callbacks).
 *
 * Solo para pruebas locales: ?adsmock=1 simula un anuncio de 1.5 s.
 */
(function () {
  'use strict';
  var ADS_CONFIG = {
    provider: null,            // null | 'monetag' | 'crazygames'
    monetag: { zoneId: '' },   // p. ej. '1234567'
    crazygames: {},
    interstitialEvery: 3       // niveles entre anuncios intersticiales
  };
  try { if (/[?&]adsmock=1/.test(location.search)) ADS_CONFIG.provider = 'mock'; } catch (e) {}

  var cgReady = false;
  function cg() { return window.CrazyGames && window.CrazyGames.SDK; }
  function monetagFn() {
    var z = ADS_CONFIG.monetag.zoneId;
    return z && typeof window['show_' + z] === 'function' ? window['show_' + z] : null;
  }

  function init() {
    if (ADS_CONFIG.provider === 'crazygames' && cg()) {
      Promise.resolve(cg().init && cg().init()).then(function () { cgReady = true; }).catch(function () {});
    }
  }

  function rewardedAvailable() {
    switch (ADS_CONFIG.provider) {
      case 'mock': return true;
      case 'monetag': return !!monetagFn();
      case 'crazygames': return !!cg();
      default: return false;
    }
  }

  // Resuelve {ok:true} si el jugador vio el anuncio completo; {ok:false, reason} si no.
  function showRewarded() {
    return new Promise(function (resolve) {
      var p = ADS_CONFIG.provider;
      if (!rewardedAvailable()) return resolve({ ok: false, reason: 'no_ad_available' });
      if (p === 'mock') return setTimeout(function () { resolve({ ok: true }); }, 1500);
      if (p === 'monetag') {
        try { monetagFn()().then(function () { resolve({ ok: true }); }, function () { resolve({ ok: false, reason: 'error' }); }); }
        catch (e) { resolve({ ok: false, reason: 'error' }); }
        return;
      }
      if (p === 'crazygames') {
        try {
          cg().ad.requestAd('rewarded', {
            adStarted: function () { api.onAdStart && api.onAdStart(); },
            adFinished: function () { api.onAdEnd && api.onAdEnd(); resolve({ ok: true }); },
            adError: function () { api.onAdEnd && api.onAdEnd(); resolve({ ok: false, reason: 'error' }); }
          });
        } catch (e) { resolve({ ok: false, reason: 'error' }); }
        return;
      }
      resolve({ ok: false, reason: 'no_ad_available' });
    });
  }

  var levelsSince = 0;
  function showInterstitial() {
    return new Promise(function (resolve) {
      levelsSince++;
      if (levelsSince < ADS_CONFIG.interstitialEvery) return resolve({ ok: false, reason: 'frequency' });
      levelsSince = 0;
      var p = ADS_CONFIG.provider;
      if (p === 'crazygames' && cg()) {
        try {
          cg().ad.requestAd('midgame', {
            adStarted: function () { api.onAdStart && api.onAdStart(); },
            adFinished: function () { api.onAdEnd && api.onAdEnd(); resolve({ ok: true }); },
            adError: function () { api.onAdEnd && api.onAdEnd(); resolve({ ok: false, reason: 'error' }); }
          });
        } catch (e) { resolve({ ok: false, reason: 'error' }); }
        return;
      }
      // Monetag interstitial / mock: no-op por ahora.
      resolve({ ok: false, reason: 'no_ad_available' });
    });
  }

  // Ganchos que CrazyGames pide (inicio / fin de partida, momento feliz).
  function gameplayStart() { try { if (ADS_CONFIG.provider === 'crazygames' && cg()) cg().game.gameplayStart(); } catch (e) {} }
  function gameplayStop() { try { if (ADS_CONFIG.provider === 'crazygames' && cg()) cg().game.gameplayStop(); } catch (e) {} }
  function happyTime() { try { if (ADS_CONFIG.provider === 'crazygames' && cg()) cg().game.happytime(); } catch (e) {} }

  var api = {
    config: ADS_CONFIG, init: init, rewardedAvailable: rewardedAvailable,
    showRewarded: showRewarded, showInterstitial: showInterstitial,
    gameplayStart: gameplayStart, gameplayStop: gameplayStop, happyTime: happyTime,
    onAdStart: null, onAdEnd: null
  };
  window.TiendaAds = api;
})();
