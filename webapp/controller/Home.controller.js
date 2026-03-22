sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("com.personal.zwmapp.controller.Home", {
        onInit() {
            // Success sound (short beep)
            this._successSound = "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAAAAAA/////wAAAP///wAAAP///wAAAP///wAAAP///wAA";

            // Error sound (different tone)
            this._errorSound = "data:audio/wav;base64,UklGRoQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YYAAAAAAAP///wAAAP///wAAAP///wAA/////wAA/////wAA/////wAA";

            document.addEventListener("keydown", this._handleKeyDown.bind(this));
        },
  
        _handleKeyDown: function (oEvent) {
            switch (oEvent.keyCode) {
                case 112: // F1
                    oEvent.preventDefault(); // stop browser help popup
                    this.fnOnPressF1();
                    break;

                case 113: // F2
                    this.fnOnPressF2();
                    break;
            }
        },

        fnOnPressF1: function(oEvent){
            var audio = new Audio(this._successSound);
            audio.play();
            MessageToast.show("F1 Key Pressed");
        },
        fnOnPressF2: function(){
            var audio = new Audio(this._errorSound);
            audio.play();
            MessageToast.show("F2 Key Pressed");
        },
        onExit: function() {
           document.removeEventListener("keydown", this._handleKeyDown.bind(this));
        }
    });
});