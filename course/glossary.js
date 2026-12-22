/* Pop-up definitions for the bold words in the lessons (tap or hover a dotted-underline word).
   Kept apart from lessons.js so regenerating that file does not erase it.
   COURSE.G = [ {k:['key','other spelling'], t:'Title', d:'definition (basic html ok)', img:'img/...', cap:'caption'} ]
   A bold word in a paragraph gets a pop-up when its lower-case text (trailing dot removed) matches a key.
   The bold lead-in at the very start of a paragraph is a heading and never gets one. */
(function(){
var C=window.COURSE;if(!C)return;
var F='FAA Pilot\u2019s Handbook of Aeronautical Knowledge';
C.G=(C.G||[]).concat([
{k:['critical angle of attack'],t:'Critical angle of attack',d:'The angle of attack where the wing makes its most lift. Go past it and the air breaks away from the top of the wing and the wing stalls. It is the same angle at any airspeed, weight or bank, which is why a stall can happen at many different speeds. The stall warning sounds just before the wing reaches it.'},
{k:['ailerons','aileron'],t:'Ailerons',d:'The two control surfaces on the back edge of the wings, near the tips. The pilot moves them with the yoke. They go in opposite directions: one goes up, one goes down, and the airplane rolls toward the wing whose aileron is up.',img:'img/l12-05.jpg',cap:'One aileron deflects up, the other down. '+F},
{k:['elevator'],t:'Elevator',d:'The hinged surface on the back of the horizontal tail. Pulling back raises it, the tail is pushed down and the nose goes up. Pushing forward does the opposite.',img:'img/l12-15-hi.jpg',cap:'Tail parts. '+F},
{k:['rudder'],t:'Rudder',d:'The hinged surface on the back of the vertical fin. It is moved with the rudder pedals. It swings the nose left or right (yaw), and it keeps turns coordinated.',img:'img/l12-15-hi.jpg',cap:'Tail parts. '+F},
{k:['adverse yaw'],t:'Adverse yaw',d:'When an airplane rolls into a turn, the nose swings the <b>wrong</b> way, away from the turn. The rising wing makes more lift and so more drag, and that drag pulls the nose back. Rudder in the direction of the turn fixes it.',img:'img/l12-04.jpg',cap:'The rising wing drags the nose the wrong way. '+F},
{k:['differential ailerons'],t:'Differential ailerons',d:'Ailerons set up so the one that goes up moves farther than the one that goes down. The extra drag on the wing that is going down helps cancel adverse yaw.',img:'img/l12-05.jpg',cap:'The up aileron moves farther. '+F},
{k:['frise-type ailerons'],t:'Frise-type ailerons',d:'Ailerons hinged a little behind their front edge. When one is raised, its nose sticks down into the airflow and makes drag on that wing, which helps cancel adverse yaw.',img:'img/l12-06.jpg',cap:'Frise-type ailerons. '+F},
{k:['coupled ailerons and rudder'],t:'Coupled ailerons and rudder',d:'Springs link the aileron and rudder controls so the rudder moves a little whenever the ailerons are used. It does part of the coordinating automatically.'},
{k:['t-tail'],t:'T-tail',d:'A tail with the horizontal surface mounted on top of the fin, up out of the propeller\u2019s slipstream and most of the wing\u2019s downwash.',img:'img/l12-09.jpg',cap:'A T-tail on a Piper. '+F},
{k:['stabilator'],t:'Stabilator',d:'A horizontal tail that is one piece. The <b>whole</b> tail pivots instead of just a hinged elevator on the back. The Archer has one.',img:'img/l12-10.jpg',cap:'A stabilator with its anti-servo tab. '+F},
{k:['canard'],t:'Canard',d:'An airplane with its small horizontal surface at the <b>front</b>, ahead of the main wing, instead of at the tail. It is usually built so the canard stalls first.',img:'img/l12-11.jpg',cap:'A canard design. '+F},
{k:['plain'],t:'Plain flap',d:'The simplest flap: just the back part of the wing, hinged so it can swing down.',img:'img/gl/flap-plain.jpg',cap:'Plain flap. '+F},
{k:['split'],t:'Split flap',d:'Only the bottom surface of the wing hinges down. It makes a lot of drag and not much change in pitch.',img:'img/gl/flap-split.jpg',cap:'Split flap. '+F},
{k:['slotted'],t:'Slotted flap',d:'A flap that leaves a gap when it is down. Fast air flows through the gap over the top of the flap and keeps the airflow attached longer.',img:'img/gl/flap-slotted.jpg',cap:'Slotted flap. '+F},
{k:['fowler'],t:'Fowler flap',d:'A flap that slides back and down on tracks. It makes the wing bigger and more curved at once, so it gives the most lift of the four types.',img:'img/gl/flap-fowler.jpg',cap:'Fowler flap. '+F},
{k:['leading-edge devices'],t:'Leading-edge devices',d:'Slots, slats, leading-edge flaps and cuffs, all fitted to the <b>front</b> of the wing. They help the air stay attached at a higher angle of attack, so the wing can fly slower before it stalls.',img:'img/l12-23.jpg',cap:'A leading-edge flap and a cuff. '+F},
{k:['spoilers'],t:'Spoilers',d:'Panels that pop up from the top of the wing to \u201cspoil\u201d the lift and add drag. Gliders and jets use them to come down fast or help roll. The Archer does not have them.'},
{k:['tricycle'],t:'Tricycle gear',d:'Two main wheels under the wings and a third wheel under the nose, like the Archer. The airplane is steady and easy to steer on the ground.',img:'img/l12-29.jpg',cap:'A tricycle-gear airplane. '+F},
{k:['conventional (tailwheel)','conventional','tailwheel'],t:'Conventional (tailwheel) gear',d:'Two main wheels up front and a small wheel at the tail. It looks classic, but the airplane is easier to swing around on the ground, so a special endorsement is needed to fly one.',img:'img/l12-28.jpg',cap:'A tailwheel airplane. '+F},
{k:['amperes','amps','ampere','amp'],t:'Amperes (amps)',d:'How much electricity is flowing, the current. In the hose picture, it is how much water is moving through.',img:'img/l12-36.jpg',cap:'Volts, amps, ohms and watts'},
{k:['volts','volt'],t:'Volts',d:'The electrical \u201cpressure\u201d that pushes the current along. In the hose picture, it is the water pressure.',img:'img/l12-36.jpg',cap:'Volts, amps, ohms and watts'},
{k:['ohms','ohm'],t:'Ohms',d:'How much a wire or part resists the current. In the hose picture, it is how narrow the hose is.',img:'img/l12-36.jpg',cap:'Volts, amps, ohms and watts'},
{k:['watts','watt'],t:'Watts',d:'The power being used: volts \u00d7 amps. A bigger load, like a landing light, uses more watts.',img:'img/l12-36.jpg',cap:'Volts, amps, ohms and watts'},
{k:['ground power unit (gpu)','ground power unit','gpu'],t:'Ground power unit (GPU)',d:'A cart plugged into the airplane to start the engine when the battery is weak or it is cold. Once the engine runs, the alternator takes over.',img:'img/l12-38.jpg',cap:'A ground power unit'},
{k:['rotor'],t:'Rotor',d:'The part of the alternator that <b>spins</b>. It is an electromagnet turned by a belt from the engine.',img:'img/l12-40.jpg',cap:'Inside an alternator'},
{k:['stator'],t:'Stator',d:'The part of the alternator that stays <b>fixed</b>. The spinning rotor makes electricity in its wire coils.',img:'img/l12-40.jpg',cap:'Inside an alternator'},
{k:['rectifier'],t:'Rectifier',d:'A set of diodes (one-way gates for electricity) that changes the alternator\u2019s AC into the DC that the airplane uses.'},
{k:['voltage regulator'],t:'Voltage regulator',d:'The box that keeps the alternator\u2019s output steady, about 28 volts in the Archer, no matter how fast the engine turns or how much equipment is on.',img:'img/l12-42.jpg',cap:'Electrical system schematic'},
{k:['bus bar','bus'],t:'Bus bar',d:'A metal strip that spreads power out to a group of equipment. Each breaker or fuse hangs off it.',img:'img/l12-43.jpg',cap:'A bus bar with breakers'},
{k:['fuses','fuse'],t:'Fuse',d:'A thin wire that melts when too much current flows, which opens the circuit. Once it blows, it has to be replaced.'},
{k:['circuit breakers','circuit breaker'],t:'Circuit breaker',d:'A switch that pops open when too much current flows, to protect the wiring. Unlike a fuse, it can be pushed back in. A pilot resets one only once, and only if that equipment is needed.',img:'img/l12-44.jpg',cap:'A circuit breaker panel'},
{k:['loadmeter'],t:'Loadmeter',d:'A gauge that shows how much of the alternator\u2019s output is being used. It never goes below zero, so a dead alternator just reads zero.'},
{k:['continuous-flow'],t:'Continuous-flow oxygen',d:'The simplest and most common system in light airplanes. Oxygen flows all the time through a cannula or a mask, whether the pilot is breathing in or out.',img:'img/l12-54.jpg',cap:'A cannula. '+F},
{k:['electrical pulse-demand','pulse-demand'],t:'Pulse-demand oxygen',d:'An electronic system that sends a puff of oxygen only on each inhalation. It saves oxygen, so a bottle lasts longer.'},
{k:['diluter-demand'],t:'Diluter-demand oxygen',d:'Oxygen comes only on each inhalation, mixed with cabin air in the right amount for the altitude. It needs a tight-fitting mask.',img:'img/l12-55.jpg',cap:'An oxygen mask. '+F},
{k:['pressure-demand'],t:'Pressure-demand oxygen',d:'Like diluter-demand, but the oxygen is pushed in under pressure at very high altitude, so enough oxygen still gets in above about 34,000 ft.'}
]);
})();
