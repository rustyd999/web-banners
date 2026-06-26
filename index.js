(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.balloon1 = function() {
	this.initialize(img.balloon1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,307,386);


(lib.balloon2 = function() {
	this.initialize(img.balloon2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,274,323);


(lib.cox = function() {
	this.initialize(img.cox);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,600,500);


(lib.iris1 = function() {
	this.initialize(img.iris1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,600,500);


(lib.iris2 = function() {
	this.initialize(img.iris2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,600,500);


(lib.lockup = function() {
	this.initialize(img.lockup);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,600,500);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.lockup_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.lockup();
	this.instance.setTransform(61,28,0.3933,0.3933);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.lockup_1, new cjs.Rectangle(61,28,236,196.7), null);


(lib.iris2_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.iris2();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.iris2_1, new cjs.Rectangle(0,0,300,250), null);


(lib.iris1_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.iris1();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.iris1_1, new cjs.Rectangle(0,0,300,250), null);


(lib.cox_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.cox();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cox_1, new cjs.Rectangle(0,0,300,250), null);


(lib.bal2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.balloon2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bal2, new cjs.Rectangle(0,0,274,323), null);


(lib.bal1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.balloon1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bal1, new cjs.Rectangle(0,0,307,386), null);


// stage content:
(lib.balloons_300x250 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,209];
	// timeline functions:
	this.frame_0 = function() {
		// GOOGLE STUDIO CLICKTAG //
		
		this.clickTag.on("click", bgClick.bind(this));
		function bgClick() {
			Enabler.exit('Clickthrough');
		}
	}
	this.frame_209 = function() {
		// PAUSE ANIMATION IN MILLISECONDS //
		
		this.stop();
		setTimeout(this.play.bind(this), 3500);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(209).call(this.frame_209).wait(1));

	// border
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#999999").ss(2,1,1).p("A3bzhMAu3AAAMAAAAnDMgu3AAAg");
	this.shape.setTransform(150,125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(210));

	// balloon2_copy
	this.instance = new lib.bal2();
	this.instance.setTransform(183.05,-32.75,0.2316,0.2316,-14.9985,0,0,137.2,161.1);
	this.instance.alpha = 0.8984;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(19).to({_off:false},0).to({regY:161.7,scaleX:0.2297,scaleY:0.2297,rotation:0.0114,guide:{path:[183,-32.7,179.6,-20.2,177.9,-4.2,173.2,37.8,179.7,101.9,184.4,149.3,194.5,202.7,202,242.2,205.6,254,211.4,273,217.4,286.6]}},169,cjs.Ease.cubicOut).wait(22));

	// balloon1
	this.instance_1 = new lib.bal1();
	this.instance_1.setTransform(6.25,-51.65,0.3082,0.3082,30.002,0,0,153.2,192.5);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(19).to({_off:false},0).to({regX:153.6,regY:193,scaleX:0.3083,scaleY:0.3083,rotation:59.9994,guide:{path:[6.3,-51.6,33.7,-33.9,53,-17.5,63.1,-8.9,70.9,-0.9,71.5,-0.3,72,0.4,89.7,19,94.2,34.7,101.3,59.3,92.2,103.5,85,138.4,72,167.9,70.7,170.9,69.3,173.8,65.1,183,61.9,195.1,60.2,201.5,58.8,208.8,54.9,229.3,54.4,251.8,53.9,275,57,294.9,57.6,298.1,58.2,301.2]}},143,cjs.Ease.cubicOut).wait(48));

	// balloon2_copy
	this.instance_2 = new lib.bal2();
	this.instance_2.setTransform(224.05,-104.8,0.4872,0.4872,14.9994,0,0,137.2,161.3);
	this.instance_2.alpha = 0.8984;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(19).to({_off:false},0).to({regX:137,regY:161.6,scaleX:0.5147,scaleY:0.5147,rotation:-44.9964,x:311.1,y:314.45,alpha:1},140,cjs.Ease.cubicOut).wait(51));

	// balloon2
	this.instance_3 = new lib.bal2();
	this.instance_3.setTransform(27.1,-87.4,0.3137,0.3137,-29.9979,0,0,137.2,161.5);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).to({regX:136.8,regY:161.2,rotation:60.0076,x:-0.95,y:290.45},169,cjs.Ease.cubicOut).wait(22));

	// balloon2
	this.instance_4 = new lib.bal2();
	this.instance_4.setTransform(137.05,-67.45,0.3138,0.3138,0,0,0,137.1,161.5);
	this.instance_4.alpha = 0.8984;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(19).to({_off:false},0).to({scaleX:0.3137,scaleY:0.3137,rotation:-14.998,x:111.05,y:290.45,alpha:1},140,cjs.Ease.cubicOut).wait(51));

	// balloon1
	this.instance_5 = new lib.bal1();
	this.instance_5.setTransform(180.5,-50.6,0.3538,0.3538,59.9961,0,0,154,193.3);
	this.instance_5.alpha = 0.8984;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(19).to({_off:false},0).to({x:190.1,y:317.35},136,cjs.Ease.cubicOut).wait(55));

	// balloon1_copy
	this.instance_6 = new lib.bal1();
	this.instance_6.setTransform(84.3,-85.5,0.3083,0.3083,0,0,0,153.5,193);
	this.instance_6.alpha = 0.8984;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(19).to({_off:false},0).to({regY:193.1,rotation:-15.0007,x:224.35,y:308.55,alpha:1},152,cjs.Ease.cubicOut).wait(39));

	// msk (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_19 = new cjs.Graphics().p("A3bafMAAAg09MAu3AAAMAAAA09g");
	var mask_graphics_20 = new cjs.Graphics().p("A3baVMAAAg0pMAu3AAAMAAAA0pg");
	var mask_graphics_21 = new cjs.Graphics().p("A3baMMAAAg0XMAu3AAAMAAAA0Xg");
	var mask_graphics_22 = new cjs.Graphics().p("A3baDMAAAg0FMAu3AAAMAAAA0Fg");
	var mask_graphics_23 = new cjs.Graphics().p("A3bZ6MAAAgzzMAu3AAAMAAAAzzg");
	var mask_graphics_24 = new cjs.Graphics().p("A3bZxMAAAgzhMAu3AAAMAAAAzhg");
	var mask_graphics_25 = new cjs.Graphics().p("A3bZoMAAAgzPMAu3AAAMAAAAzPg");
	var mask_graphics_26 = new cjs.Graphics().p("A3bZfMAAAgy9MAu3AAAMAAAAy9g");
	var mask_graphics_27 = new cjs.Graphics().p("A3bZXMAAAgytMAu3AAAMAAAAytg");
	var mask_graphics_28 = new cjs.Graphics().p("A3bZOMAAAgycMAu3AAAMAAAAycg");
	var mask_graphics_29 = new cjs.Graphics().p("A3bZGMAAAgyLMAu3AAAMAAAAyLg");
	var mask_graphics_30 = new cjs.Graphics().p("A3bY+MAAAgx7MAu3AAAMAAAAx7g");
	var mask_graphics_31 = new cjs.Graphics().p("A3bY2MAAAgxrMAu3AAAMAAAAxrg");
	var mask_graphics_32 = new cjs.Graphics().p("A3bYuMAAAgxbMAu3AAAMAAAAxbg");
	var mask_graphics_33 = new cjs.Graphics().p("A3bYmMAAAgxMMAu3AAAMAAAAxMg");
	var mask_graphics_34 = new cjs.Graphics().p("A3bYfMAAAgw9MAu3AAAMAAAAw9g");
	var mask_graphics_35 = new cjs.Graphics().p("A3bYXMAAAgwtMAu3AAAMAAAAwtg");
	var mask_graphics_36 = new cjs.Graphics().p("A3bYQMAAAgwfMAu3AAAMAAAAwfg");
	var mask_graphics_37 = new cjs.Graphics().p("A3bYJMAAAgwQMAu3AAAMAAAAwQg");
	var mask_graphics_38 = new cjs.Graphics().p("A3bYBMAAAgwBMAu3AAAMAAAAwBg");
	var mask_graphics_39 = new cjs.Graphics().p("A3bX6MAAAgvzMAu3AAAMAAAAvzg");
	var mask_graphics_40 = new cjs.Graphics().p("A3bXzMAAAgvlMAu3AAAMAAAAvlg");
	var mask_graphics_41 = new cjs.Graphics().p("A3bXtMAAAgvYMAu3AAAMAAAAvYg");
	var mask_graphics_42 = new cjs.Graphics().p("A3bXmMAAAgvLMAu3AAAMAAAAvLg");
	var mask_graphics_43 = new cjs.Graphics().p("A3bXfMAAAgu9MAu3AAAMAAAAu9g");
	var mask_graphics_44 = new cjs.Graphics().p("A3bXZMAAAguxMAu3AAAMAAAAuxg");
	var mask_graphics_45 = new cjs.Graphics().p("A3bXSMAAAgujMAu3AAAMAAAAujg");
	var mask_graphics_46 = new cjs.Graphics().p("A3bXMMAAAguXMAu3AAAMAAAAuXg");
	var mask_graphics_47 = new cjs.Graphics().p("A3bXGMAAAguLMAu3AAAMAAAAuLg");
	var mask_graphics_48 = new cjs.Graphics().p("A3bXAMAAAgt/MAu3AAAMAAAAt/g");
	var mask_graphics_49 = new cjs.Graphics().p("A3bW6MAAAgtzMAu3AAAMAAAAtzg");
	var mask_graphics_50 = new cjs.Graphics().p("A3bW0MAAAgtnMAu3AAAMAAAAtng");
	var mask_graphics_51 = new cjs.Graphics().p("A3bWuMAAAgtbMAu3AAAMAAAAtbg");
	var mask_graphics_52 = new cjs.Graphics().p("A3bWpMAAAgtRMAu3AAAMAAAAtRg");
	var mask_graphics_53 = new cjs.Graphics().p("A3bWjMAAAgtFMAu3AAAMAAAAtFg");
	var mask_graphics_54 = new cjs.Graphics().p("A3bWeMAAAgs7MAu3AAAMAAAAs7g");
	var mask_graphics_55 = new cjs.Graphics().p("A3bWZMAAAgswMAu3AAAMAAAAswg");
	var mask_graphics_56 = new cjs.Graphics().p("A3bWTMAAAgslMAu3AAAMAAAAslg");
	var mask_graphics_57 = new cjs.Graphics().p("A3bWOMAAAgsbMAu3AAAMAAAAsbg");
	var mask_graphics_58 = new cjs.Graphics().p("A3bWJMAAAgsRMAu3AAAMAAAAsRg");
	var mask_graphics_59 = new cjs.Graphics().p("A3bWEMAAAgsHMAu3AAAMAAAAsHg");
	var mask_graphics_60 = new cjs.Graphics().p("A3bV/MAAAgr+MAu3AAAMAAAAr+g");
	var mask_graphics_61 = new cjs.Graphics().p("A3bV7MAAAgr1MAu3AAAMAAAAr1g");
	var mask_graphics_62 = new cjs.Graphics().p("A3bV2MAAAgrrMAu3AAAMAAAArrg");
	var mask_graphics_63 = new cjs.Graphics().p("A3bVyMAAAgrjMAu3AAAMAAAArjg");
	var mask_graphics_64 = new cjs.Graphics().p("A3bVtMAAAgrZMAu3AAAMAAAArZg");
	var mask_graphics_65 = new cjs.Graphics().p("A3bVpMAAAgrRMAu3AAAMAAAArRg");
	var mask_graphics_66 = new cjs.Graphics().p("A3bVlMAAAgrJMAu3AAAMAAAArJg");
	var mask_graphics_67 = new cjs.Graphics().p("A3bVgMAAAgq/MAu3AAAMAAAAq/g");
	var mask_graphics_68 = new cjs.Graphics().p("A3bVcMAAAgq3MAu3AAAMAAAAq3g");
	var mask_graphics_69 = new cjs.Graphics().p("A3bVYMAAAgqvMAu3AAAMAAAAqvg");
	var mask_graphics_70 = new cjs.Graphics().p("A3bVUMAAAgqnMAu3AAAMAAAAqng");
	var mask_graphics_71 = new cjs.Graphics().p("A3bVRMAAAgqgMAu3AAAMAAAAqgg");
	var mask_graphics_72 = new cjs.Graphics().p("A3bVNMAAAgqZMAu3AAAMAAAAqZg");
	var mask_graphics_73 = new cjs.Graphics().p("A3bVJMAAAgqRMAu3AAAMAAAAqRg");
	var mask_graphics_74 = new cjs.Graphics().p("A3bVFMAAAgqJMAu3AAAMAAAAqJg");
	var mask_graphics_75 = new cjs.Graphics().p("A3bVCMAAAgqDMAu3AAAMAAAAqDg");
	var mask_graphics_76 = new cjs.Graphics().p("A3bU/MAAAgp9MAu3AAAMAAAAp9g");
	var mask_graphics_77 = new cjs.Graphics().p("A3bU7MAAAgp1MAu3AAAMAAAAp1g");
	var mask_graphics_78 = new cjs.Graphics().p("A3bU4MAAAgpvMAu3AAAMAAAApvg");
	var mask_graphics_79 = new cjs.Graphics().p("A3bU1MAAAgppMAu3AAAMAAAAppg");
	var mask_graphics_80 = new cjs.Graphics().p("A3bUyMAAAgpjMAu3AAAMAAAApjg");
	var mask_graphics_81 = new cjs.Graphics().p("A3bUvMAAAgpdMAu3AAAMAAAApdg");
	var mask_graphics_82 = new cjs.Graphics().p("A3bUsMAAAgpXMAu3AAAMAAAApXg");
	var mask_graphics_83 = new cjs.Graphics().p("A3bUpMAAAgpRMAu3AAAMAAAApRg");
	var mask_graphics_84 = new cjs.Graphics().p("A3bUnMAAAgpMMAu3AAAMAAAApMg");
	var mask_graphics_85 = new cjs.Graphics().p("A3bUkMAAAgpHMAu3AAAMAAAApHg");
	var mask_graphics_86 = new cjs.Graphics().p("A3bUhMAAAgpBMAu3AAAMAAAApBg");
	var mask_graphics_87 = new cjs.Graphics().p("A3bUfMAAAgo9MAu3AAAMAAAAo9g");
	var mask_graphics_88 = new cjs.Graphics().p("A3bUcMAAAgo3MAu3AAAMAAAAo3g");
	var mask_graphics_89 = new cjs.Graphics().p("A3bUaMAAAgozMAu3AAAMAAAAozg");
	var mask_graphics_90 = new cjs.Graphics().p("A3bUXMAAAgotMAu3AAAMAAAAotg");
	var mask_graphics_91 = new cjs.Graphics().p("A3bUVMAAAgopMAu3AAAMAAAAopg");
	var mask_graphics_92 = new cjs.Graphics().p("A3bUTMAAAgolMAu3AAAMAAAAolg");
	var mask_graphics_93 = new cjs.Graphics().p("A3bURMAAAgohMAu3AAAMAAAAohg");
	var mask_graphics_94 = new cjs.Graphics().p("A3bUPMAAAgodMAu3AAAMAAAAodg");
	var mask_graphics_95 = new cjs.Graphics().p("A3bUMMAAAgoYMAu3AAAMAAAAoYg");
	var mask_graphics_96 = new cjs.Graphics().p("A3bULMAAAgoUMAu3AAAMAAAAoUg");
	var mask_graphics_97 = new cjs.Graphics().p("A3bUJMAAAgoRMAu3AAAMAAAAoRg");
	var mask_graphics_98 = new cjs.Graphics().p("A3bUHMAAAgoNMAu3AAAMAAAAoNg");
	var mask_graphics_99 = new cjs.Graphics().p("A3bUFMAAAgoJMAu3AAAMAAAAoJg");
	var mask_graphics_100 = new cjs.Graphics().p("A3bUDMAAAgoFMAu3AAAMAAAAoFg");
	var mask_graphics_101 = new cjs.Graphics().p("A3bUCMAAAgoCMAu3AAAMAAAAoCg");
	var mask_graphics_102 = new cjs.Graphics().p("A3bUAMAAAgn/MAu3AAAMAAAAn/g");
	var mask_graphics_103 = new cjs.Graphics().p("A3bT/MAAAgn8MAu3AAAMAAAAn8g");
	var mask_graphics_104 = new cjs.Graphics().p("A3bT9MAAAgn5MAu3AAAMAAAAn5g");
	var mask_graphics_105 = new cjs.Graphics().p("A3bT8MAAAgn3MAu3AAAMAAAAn3g");
	var mask_graphics_106 = new cjs.Graphics().p("A3bT6MAAAgnzMAu3AAAMAAAAnzg");
	var mask_graphics_107 = new cjs.Graphics().p("A3bT5MAAAgnxMAu3AAAMAAAAnxg");
	var mask_graphics_108 = new cjs.Graphics().p("A3bT3MAAAgntMAu3AAAMAAAAntg");
	var mask_graphics_109 = new cjs.Graphics().p("A3bT2MAAAgnrMAu3AAAMAAAAnrg");
	var mask_graphics_110 = new cjs.Graphics().p("A3bT1MAAAgnpMAu3AAAMAAAAnpg");
	var mask_graphics_111 = new cjs.Graphics().p("A3bT0MAAAgnnMAu3AAAMAAAAnng");
	var mask_graphics_112 = new cjs.Graphics().p("A3bTzMAAAgnlMAu3AAAMAAAAnlg");
	var mask_graphics_113 = new cjs.Graphics().p("A3bTyMAAAgnjMAu3AAAMAAAAnjg");
	var mask_graphics_114 = new cjs.Graphics().p("A3bTxMAAAgnhMAu3AAAMAAAAnhg");
	var mask_graphics_115 = new cjs.Graphics().p("A3bTwMAAAgnfMAu3AAAMAAAAnfg");
	var mask_graphics_116 = new cjs.Graphics().p("A3bTvMAAAgndMAu3AAAMAAAAndg");
	var mask_graphics_117 = new cjs.Graphics().p("A3bTuMAAAgnbMAu3AAAMAAAAnbg");
	var mask_graphics_118 = new cjs.Graphics().p("A3bTtMAAAgnZMAu3AAAMAAAAnZg");
	var mask_graphics_119 = new cjs.Graphics().p("A3bTsMAAAgnXMAu3AAAMAAAAnXg");
	var mask_graphics_120 = new cjs.Graphics().p("A3bTsMAAAgnWMAu3AAAMAAAAnWg");
	var mask_graphics_121 = new cjs.Graphics().p("A3bTrMAAAgnVMAu3AAAMAAAAnVg");
	var mask_graphics_122 = new cjs.Graphics().p("A3bTqMAAAgnTMAu3AAAMAAAAnTg");
	var mask_graphics_123 = new cjs.Graphics().p("A3bTqMAAAgnTMAu3AAAMAAAAnTg");
	var mask_graphics_124 = new cjs.Graphics().p("A3bTpMAAAgnRMAu3AAAMAAAAnRg");
	var mask_graphics_125 = new cjs.Graphics().p("A3bToMAAAgnPMAu3AAAMAAAAnPg");
	var mask_graphics_126 = new cjs.Graphics().p("A3bToMAAAgnPMAu3AAAMAAAAnPg");
	var mask_graphics_127 = new cjs.Graphics().p("A3bTnMAAAgnNMAu3AAAMAAAAnNg");
	var mask_graphics_128 = new cjs.Graphics().p("A3bTnMAAAgnNMAu3AAAMAAAAnNg");
	var mask_graphics_129 = new cjs.Graphics().p("A3bTmMAAAgnLMAu3AAAMAAAAnLg");
	var mask_graphics_130 = new cjs.Graphics().p("A3bTmMAAAgnLMAu3AAAMAAAAnLg");
	var mask_graphics_131 = new cjs.Graphics().p("A3bTlMAAAgnJMAu3AAAMAAAAnJg");
	var mask_graphics_132 = new cjs.Graphics().p("A3bTlMAAAgnJMAu3AAAMAAAAnJg");
	var mask_graphics_133 = new cjs.Graphics().p("A3bTlMAAAgnJMAu3AAAMAAAAnJg");
	var mask_graphics_134 = new cjs.Graphics().p("A3bTlMAAAgnJMAu3AAAMAAAAnJg");
	var mask_graphics_135 = new cjs.Graphics().p("A3bTkMAAAgnHMAu3AAAMAAAAnHg");
	var mask_graphics_136 = new cjs.Graphics().p("A3bTkMAAAgnHMAu3AAAMAAAAnHg");
	var mask_graphics_137 = new cjs.Graphics().p("A3bTkMAAAgnHMAu3AAAMAAAAnHg");
	var mask_graphics_138 = new cjs.Graphics().p("A3bTjMAAAgnGMAu3AAAMAAAAnGg");
	var mask_graphics_139 = new cjs.Graphics().p("A3bTjMAAAgnFMAu3AAAMAAAAnFg");
	var mask_graphics_140 = new cjs.Graphics().p("A3bTjMAAAgnFMAu3AAAMAAAAnFg");
	var mask_graphics_141 = new cjs.Graphics().p("A3bTjMAAAgnFMAu3AAAMAAAAnFg");
	var mask_graphics_142 = new cjs.Graphics().p("A3bTjMAAAgnFMAu3AAAMAAAAnFg");
	var mask_graphics_143 = new cjs.Graphics().p("A3bTiMAAAgnEMAu3AAAMAAAAnEg");
	var mask_graphics_144 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_145 = new cjs.Graphics().p("A3bTjMAAAgnFMAu3AAAMAAAAnFg");
	var mask_graphics_146 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_147 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_148 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_149 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_150 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_151 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_152 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_153 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_154 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_155 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_156 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_157 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_158 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	var mask_graphics_159 = new cjs.Graphics().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(19).to({graphics:mask_graphics_19,x:150,y:80.5}).wait(1).to({graphics:mask_graphics_20,x:150,y:87.7}).wait(1).to({graphics:mask_graphics_21,x:150,y:94.775}).wait(1).to({graphics:mask_graphics_22,x:150,y:101.75}).wait(1).to({graphics:mask_graphics_23,x:150,y:108.6}).wait(1).to({graphics:mask_graphics_24,x:150,y:115.4}).wait(1).to({graphics:mask_graphics_25,x:150,y:122.075}).wait(1).to({graphics:mask_graphics_26,x:150,y:128.65}).wait(1).to({graphics:mask_graphics_27,x:150,y:135.1}).wait(1).to({graphics:mask_graphics_28,x:150,y:141.5}).wait(1).to({graphics:mask_graphics_29,x:150,y:147.775}).wait(1).to({graphics:mask_graphics_30,x:150,y:153.975}).wait(1).to({graphics:mask_graphics_31,x:150,y:160.05}).wait(1).to({graphics:mask_graphics_32,x:150,y:166.05}).wait(1).to({graphics:mask_graphics_33,x:150,y:171.95}).wait(1).to({graphics:mask_graphics_34,x:150,y:177.775}).wait(1).to({graphics:mask_graphics_35,x:150,y:183.475}).wait(1).to({graphics:mask_graphics_36,x:150,y:189.125}).wait(1).to({graphics:mask_graphics_37,x:150,y:194.65}).wait(1).to({graphics:mask_graphics_38,x:150,y:200.125}).wait(1).to({graphics:mask_graphics_39,x:150,y:205.475}).wait(1).to({graphics:mask_graphics_40,x:150,y:210.725}).wait(1).to({graphics:mask_graphics_41,x:150,y:215.9}).wait(1).to({graphics:mask_graphics_42,x:150,y:221.025}).wait(1).to({graphics:mask_graphics_43,x:150,y:226.025}).wait(1).to({graphics:mask_graphics_44,x:150,y:230.925}).wait(1).to({graphics:mask_graphics_45,x:150,y:235.775}).wait(1).to({graphics:mask_graphics_46,x:150,y:240.55}).wait(1).to({graphics:mask_graphics_47,x:150,y:245.2}).wait(1).to({graphics:mask_graphics_48,x:150,y:249.775}).wait(1).to({graphics:mask_graphics_49,x:150,y:254.3}).wait(1).to({graphics:mask_graphics_50,x:150,y:258.7}).wait(1).to({graphics:mask_graphics_51,x:150,y:263.075}).wait(1).to({graphics:mask_graphics_52,x:150,y:267.325}).wait(1).to({graphics:mask_graphics_53,x:150,y:271.5}).wait(1).to({graphics:mask_graphics_54,x:150,y:275.625}).wait(1).to({graphics:mask_graphics_55,x:150,y:279.65}).wait(1).to({graphics:mask_graphics_56,x:150,y:283.575}).wait(1).to({graphics:mask_graphics_57,x:150,y:287.475}).wait(1).to({graphics:mask_graphics_58,x:150,y:291.275}).wait(1).to({graphics:mask_graphics_59,x:150,y:295}).wait(1).to({graphics:mask_graphics_60,x:150,y:298.65}).wait(1).to({graphics:mask_graphics_61,x:150,y:302.225}).wait(1).to({graphics:mask_graphics_62,x:150,y:305.75}).wait(1).to({graphics:mask_graphics_63,x:150,y:309.2}).wait(1).to({graphics:mask_graphics_64,x:150,y:312.55}).wait(1).to({graphics:mask_graphics_65,x:150,y:315.825}).wait(1).to({graphics:mask_graphics_66,x:150,y:319.05}).wait(1).to({graphics:mask_graphics_67,x:150,y:322.225}).wait(1).to({graphics:mask_graphics_68,x:150,y:325.325}).wait(1).to({graphics:mask_graphics_69,x:150,y:328.325}).wait(1).to({graphics:mask_graphics_70,x:150,y:331.275}).wait(1).to({graphics:mask_graphics_71,x:150,y:334.2}).wait(1).to({graphics:mask_graphics_72,x:150,y:337}).wait(1).to({graphics:mask_graphics_73,x:150,y:339.775}).wait(1).to({graphics:mask_graphics_74,x:150,y:342.45}).wait(1).to({graphics:mask_graphics_75,x:150,y:345.1}).wait(1).to({graphics:mask_graphics_76,x:150,y:347.675}).wait(1).to({graphics:mask_graphics_77,x:150,y:350.175}).wait(1).to({graphics:mask_graphics_78,x:150,y:352.625}).wait(1).to({graphics:mask_graphics_79,x:150,y:355.025}).wait(1).to({graphics:mask_graphics_80,x:150,y:357.35}).wait(1).to({graphics:mask_graphics_81,x:150,y:359.65}).wait(1).to({graphics:mask_graphics_82,x:150,y:361.85}).wait(1).to({graphics:mask_graphics_83,x:150,y:364}).wait(1).to({graphics:mask_graphics_84,x:150,y:366.1}).wait(1).to({graphics:mask_graphics_85,x:150,y:368.175}).wait(1).to({graphics:mask_graphics_86,x:150,y:370.15}).wait(1).to({graphics:mask_graphics_87,x:150,y:372.1}).wait(1).to({graphics:mask_graphics_88,x:150,y:373.975}).wait(1).to({graphics:mask_graphics_89,x:150,y:375.825}).wait(1).to({graphics:mask_graphics_90,x:150,y:377.575}).wait(1).to({graphics:mask_graphics_91,x:150,y:379.325}).wait(1).to({graphics:mask_graphics_92,x:150,y:381.025}).wait(1).to({graphics:mask_graphics_93,x:150,y:382.625}).wait(1).to({graphics:mask_graphics_94,x:150,y:384.225}).wait(1).to({graphics:mask_graphics_95,x:150,y:385.75}).wait(1).to({graphics:mask_graphics_96,x:150,y:387.25}).wait(1).to({graphics:mask_graphics_97,x:150,y:388.675}).wait(1).to({graphics:mask_graphics_98,x:150,y:390.075}).wait(1).to({graphics:mask_graphics_99,x:150,y:391.45}).wait(1).to({graphics:mask_graphics_100,x:150,y:392.725}).wait(1).to({graphics:mask_graphics_101,x:150,y:394}).wait(1).to({graphics:mask_graphics_102,x:150,y:395.2}).wait(1).to({graphics:mask_graphics_103,x:150,y:396.4}).wait(1).to({graphics:mask_graphics_104,x:150,y:397.55}).wait(1).to({graphics:mask_graphics_105,x:150,y:398.65}).wait(1).to({graphics:mask_graphics_106,x:150,y:399.675}).wait(1).to({graphics:mask_graphics_107,x:150,y:400.7}).wait(1).to({graphics:mask_graphics_108,x:150,y:401.7}).wait(1).to({graphics:mask_graphics_109,x:150,y:402.625}).wait(1).to({graphics:mask_graphics_110,x:150,y:403.525}).wait(1).to({graphics:mask_graphics_111,x:150,y:404.4}).wait(1).to({graphics:mask_graphics_112,x:150,y:405.225}).wait(1).to({graphics:mask_graphics_113,x:150,y:406.025}).wait(1).to({graphics:mask_graphics_114,x:150,y:406.775}).wait(1).to({graphics:mask_graphics_115,x:150,y:407.525}).wait(1).to({graphics:mask_graphics_116,x:150,y:408.225}).wait(1).to({graphics:mask_graphics_117,x:150,y:408.9}).wait(1).to({graphics:mask_graphics_118,x:150,y:409.525}).wait(1).to({graphics:mask_graphics_119,x:150,y:410.125}).wait(1).to({graphics:mask_graphics_120,x:150,y:410.7}).wait(1).to({graphics:mask_graphics_121,x:150,y:411.25}).wait(1).to({graphics:mask_graphics_122,x:150,y:411.775}).wait(1).to({graphics:mask_graphics_123,x:150,y:412.25}).wait(1).to({graphics:mask_graphics_124,x:150,y:412.725}).wait(1).to({graphics:mask_graphics_125,x:150,y:413.175}).wait(1).to({graphics:mask_graphics_126,x:150,y:413.575}).wait(1).to({graphics:mask_graphics_127,x:150,y:413.975}).wait(1).to({graphics:mask_graphics_128,x:150,y:414.325}).wait(1).to({graphics:mask_graphics_129,x:150,y:414.675}).wait(1).to({graphics:mask_graphics_130,x:150,y:415}).wait(1).to({graphics:mask_graphics_131,x:150,y:415.3}).wait(1).to({graphics:mask_graphics_132,x:150,y:415.575}).wait(1).to({graphics:mask_graphics_133,x:150,y:415.825}).wait(1).to({graphics:mask_graphics_134,x:150,y:416.075}).wait(1).to({graphics:mask_graphics_135,x:150,y:416.275}).wait(1).to({graphics:mask_graphics_136,x:150,y:416.5}).wait(1).to({graphics:mask_graphics_137,x:150,y:416.675}).wait(1).to({graphics:mask_graphics_138,x:150,y:416.85}).wait(1).to({graphics:mask_graphics_139,x:150,y:417.025}).wait(1).to({graphics:mask_graphics_140,x:150,y:417.15}).wait(1).to({graphics:mask_graphics_141,x:150,y:417.275}).wait(1).to({graphics:mask_graphics_142,x:150,y:417.375}).wait(1).to({graphics:mask_graphics_143,x:150,y:417.5}).wait(1).to({graphics:mask_graphics_144,x:150,y:417.6}).wait(1).to({graphics:mask_graphics_145,x:150,y:417.65}).wait(1).to({graphics:mask_graphics_146,x:150,y:417.725}).wait(1).to({graphics:mask_graphics_147,x:150,y:417.775}).wait(1).to({graphics:mask_graphics_148,x:150,y:417.825}).wait(1).to({graphics:mask_graphics_149,x:150,y:417.875}).wait(1).to({graphics:mask_graphics_150,x:150,y:417.9}).wait(1).to({graphics:mask_graphics_151,x:150,y:417.925}).wait(1).to({graphics:mask_graphics_152,x:150,y:417.95}).wait(1).to({graphics:mask_graphics_153,x:150,y:417.95}).wait(1).to({graphics:mask_graphics_154,x:150,y:418}).wait(1).to({graphics:mask_graphics_155,x:150,y:418}).wait(1).to({graphics:mask_graphics_156,x:150,y:418}).wait(1).to({graphics:mask_graphics_157,x:150,y:418}).wait(1).to({graphics:mask_graphics_158,x:150,y:418}).wait(1).to({graphics:mask_graphics_159,x:150,y:418}).wait(51));

	// iris1
	this.instance_7 = new lib.iris1_1();
	this.instance_7.setTransform(150,125,1,1,0,0,0,150,125);

	this.instance_8 = new lib.iris1();
	this.instance_8.setTransform(0,0,0.5,0.5);

	var maskedShapeInstanceList = [this.instance_7,this.instance_8];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7}]}).to({state:[{t:this.instance_8}]},149).wait(61));

	// cox
	this.instance_9 = new lib.cox_1();
	this.instance_9.setTransform(150,125,1,1,0,0,0,150,125);

	var maskedShapeInstanceList = [this.instance_9];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(210));

	// Layer_3 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_0 = new cjs.Graphics().p("AlaVtQgXgKgjgYQgogcgRgJQgRgKgpgRQgmgPgTgMQhLgsgbhbQgahbAmhOQg/gCg6gqQg1gnghg9Qgcg2gNhHQgKg3gDhNQgFhiALhDQAOhZAqg+IAIgMIgFgSQgKgpAIg3IAThhQAThzAOg3QAZhgAzg0QgcgogBg3IAAgEQAAgwAUgwQARgpAjgtQAPgTAageIAagdQhBgngWhPQgXhPAihEQgwgvAJhOQAIhKAyg2QApgtBGgmQAUgLBsgwIBjgtIAbgLQApgPAjgIQAjgIAtgDQAegCA0AAQCJgCBFAHQBfAKBaAfQAvAQAuAVQCFA/BoBlQBoBmAOBhQAFAfgEAiQgFAsgUAvQgWA3g5BZQAdAPAaAUQAXATAUAYQAqAyASA9QAQA4gCBLQAAAdgKBpQgPCwAWCBIANBMQAGAsgEAhIgBAJIAhAnQA3BIACBgQACBgg1BKQg0BKhcAeQhbAehWgdQANAhACA/QABBHAHAcQAGAVAYA0QAVAuAEAdQAFAogRAqQgQAngfAfQgzAyhgAgQhnAjicASQixAPhYAMQhgAMggABIgJABQhCAAgwgWg");
	var mask_1_graphics_19 = new cjs.Graphics().p("AjtVtQgXgKgjgYQgogcgRgJQgRgKgpgRQgmgPgTgMQhLgsgbhbQgNgtADgqIAxAAIAAvVIjWAAIAIgpQAThzAOg3QAZhgAzg0QgcgogBg3QgBgyAVgyQARgpAjgtQAPgTAageIAagdQgngXgXgmIDuAAIAAnHIjrAAIACgCQApgtBGgmQAUgLBsgwIBjgtIAagLQAYgJAVgGIALgDIADgBIAQgEIACAAQAjgIAtgDQAegCAzAAQBagBA9ACIAiACIAWACQBQAJBMAXIAAA9Qh1gbh4APIgFAAQBKAdBRALQAKgBAKABQASAUAlAFIAMgBIAAJ3IjUAAIAAU8ID6AAIAAFOIExAAQAIAVACAQQAFAogRAqQgQAngfAfQgzAyhgAgQhnAjicASQiyAPhYAMQhfAMggABIgJABQhCAAgwgWgAmzpkQgdAzANA/QAMAFAFANQAMAeAkAWIAjAAQBAgDAqglIAAgtIgLgKQgsgsgzgfIgoAAIgogUIgEAGg");
	var mask_1_graphics_43 = new cjs.Graphics().p("AlSVtQgXgKgjgYQgogcgRgJQgRgKgpgRQgmgPgTgMQg9gkgdhCIAbAAIAAtrIgEAIQgiBRgKAnIgTBSQgNAugZAZQgVAUgdAHQgbAHgagGIgHhGIAKgFQATgKAagZIAKilIgKAHIAAgHIAEgFQAUgkAGg2Ig3goIgYgCQAQgsAHghQAHgqAAhMIABh1QAAghADgUQAEgdAKgVQAOgbAbgRIAHgEIAQgTQgcgogBg3QgBgyAVgyQARgpAjgtQAWgcAtgyQhBgngWhPQgXhPAihEQgwgvAJhOQAIhKAyg2QApgtBGgmQAUgLBsgwIBjgtQA5gYAugKQAjgIAtgDQAYgBAngBIATAAQCJgCBFAHQBeAKBbAfQAvAQAuAVQCFA/BoBlQBoBmAOBhIABAEQADAdgDAgIAAACQgGArgTAuQgWA3g5BZQA4AcAqAyIAGAHQAlAwARA4QAQA4gCBLQAAAdgKBpQgPCwAWCBIANBMIABAJIhZAAIAAHRIoNAAIAAGQIGQAAQAHAVADAQQAFAogRAqQgQAngfAfQgzAyhgAgQhnAjicASQiyAPhXAMQhgAMggABIgJABQhDAAgvgWg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:mask_1_graphics_0,x:99.0596,y:144.9086}).wait(19).to({graphics:mask_1_graphics_19,x:88.1797,y:144.9089}).wait(24).to({graphics:mask_1_graphics_43,x:98.2875,y:144.9086}).wait(33).to({graphics:null,x:0,y:0}).wait(134));

	// iris2
	this.instance_10 = new lib.iris2_1();
	this.instance_10.setTransform(150,125,1,1,0,0,0,150,125);
	this.instance_10._off = true;

	var maskedShapeInstanceList = [this.instance_10];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(19).to({_off:false},0).wait(130).to({regX:149.9,scaleX:1.7325,scaleY:1.7325,x:163.05,y:201.85},45,cjs.Ease.cubicOut).wait(16));

	// lockup
	this.instance_11 = new lib.lockup_1();
	this.instance_11.setTransform(150,125,1,1,0,0,0,150,125);
	this.instance_11.alpha = 0;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(56).to({_off:false},0).to({alpha:1},5).wait(149));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(53.2,-73,369.90000000000003,496.1);
// library properties:
lib.properties = {
	id: '03682D421DDA4F5EB99133C93E2B0174',
	width: 300,
	height: 250,
	fps: 60,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"balloon1.png", id:"balloon1"},
		{src:"balloon2.png", id:"balloon2"},
		{src:"cox.png", id:"cox"},
		{src:"iris1.png", id:"iris1"},
		{src:"iris2.png", id:"iris2"},
		{src:"lockup.png", id:"lockup"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['03682D421DDA4F5EB99133C93E2B0174'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;