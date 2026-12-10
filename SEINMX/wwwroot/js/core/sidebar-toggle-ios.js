/**
 * sidebar-toggle-ios.js
 *
 * AdminLTE PushMenu, en cada resize, hace collapse() si el ancho es <= 992.
 * En iPhone/Android el visual viewport dispara resize (teclado, barra) y cierra
 * el menu. Este script solo ignora esos resize; el tap del hamburguesa lo maneja
 * AdminLTE con click nativo (un pointerup sintetico bloqueaba el tap corto).
 */
(function () {
    'use strict';

    function patchPushMenuBreakpoint() {
        const PushMenu = window.adminlte && window.adminlte.PushMenu;
        if (!PushMenu || !PushMenu.prototype || typeof PushMenu.prototype.addSidebarBreakPoint !== 'function') {
            return;
        }

        const original = PushMenu.prototype.addSidebarBreakPoint;
        PushMenu.prototype.addSidebarBreakPoint = function () {
            const breakpoint = this._config && this._config.sidebarBreakpoint
                ? this._config.sidebarBreakpoint
                : 992;
            const isMobile = window.innerWidth <= breakpoint;

            if (this._seinLastIsMobile === undefined) {
                this._seinLastIsMobile = isMobile;
                if (!isMobile) {
                    return original.apply(this, arguments);
                }
                return;
            }

            if (this._seinLastIsMobile === isMobile) {
                return;
            }

            this._seinLastIsMobile = isMobile;
            return original.apply(this, arguments);
        };
    }

    patchPushMenuBreakpoint();
})();
