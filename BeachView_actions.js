var mc_symbol_Symbol_207_28_0_fn = function() {
this.stop();

};
var sc_AnSceneNodeScene_202_0_0_fn = function() {

{
var _this = this;

//Clicking on the specified symbol instance executes a function.
_this.prev_btn.addEventListener(AnEvent.CLICK, function() {

//Go to previous scene and play
anWebgl.prevScene();
});
}

};
var mc_symbol_Symbol_204_16_0_fn = function() {
this.stop();

};
var mc_symbol_Btn_Toggle_0_0_fn = function() {
this.stop();

var _this = this;

// 1. DÉCALAGE ALÉATOIRE FORCÉ (avec un micro-délai pour le VR)
setTimeout(function() {
    if (_this.myToggleButton_mc && _this.myToggleButton_mc.loopAnim_mc) {
        var anim = _this.myToggleButton_mc.loopAnim_mc;
        var total = anim.totalFrames;
        var randomStart = Math.floor(Math.random() * total);
        
        // On force le moteur VR à traiter cette instance comme unique
        anim.gotoAndPlay(randomStart);
    }
}, 50); // 50ms suffisent pour briser la synchronisation au démarrage

// 2. LOGIQUE DU COMPTEUR (Inchangée)
if (window.globalClicks === undefined) {
    window.globalClicks = 0;
}

_this.myToggleButton_mc.addEventListener(AnEvent.CLICK, function() {
    if (!_this.isLocked) {
        _this.isLocked = true;

        // Arrêt de l'animation interne
        if (_this.myToggleButton_mc.loopAnim_mc) {
            _this.myToggleButton_mc.loopAnim_mc.stop();
        }

        // État "Down" (Frame 4 / Index 3)
        _this.gotoAndStop(3);

        window.globalClicks++;
        
        var stage = _this.parent;
        if (stage && stage.counterDisplay_mc) {
            stage.counterDisplay_mc.play();
        }

        if (window.globalClicks >= 5) {
            if (stage && stage.rewardAnim_mc) {
                stage.rewardAnim_mc.play();
            }
        }
        
        _this.myToggleButton_mc.removeAllEventListeners(AnEvent.CLICK);
    }
});

};
var mc_symbol_Btn_Toggle_1_0_fn = function() {
this.stop();

};
var mc_symbol_counterDisplay_0_0_fn = function() {
this.stop();
};
var mc_symbol_counterDisplay_1_0_fn = function() {
this.stop();
};
var mc_symbol_counterDisplay_2_0_fn = function() {
this.stop();
};
var mc_symbol_counterDisplay_3_0_fn = function() {
this.stop();
};
var mc_symbol_counterDisplay_4_0_fn = function() {
this.stop();
};
var mc_symbol_counterDisplay_5_0_fn = function() {
this.stop();
};
var mc_symbol_counterDisplay_6_0_fn = function() {
this.stop();
};
var mc_symbol_counterDisplay_7_0_fn = function() {
this.stop();
};
var mc_symbol_counterDisplay_8_0_fn = function() {
this.stop();
};
var mc_symbol_counterDisplay_9_0_fn = function() {
this.stop();
};
var mc_symbol_reward_0_0_fn = function() {
this.stop()
};
var sc_AnSceneNodeScene_201_0_0_fn = function() {

{
var _this = this;

//Clicking on the specified symbol instance executes a function.
_this.next_btn.addEventListener(AnEvent.CLICK, function() {

//Go to the specified scene and play
anWebgl.gotoScene("Scene 2");
});
}

};
