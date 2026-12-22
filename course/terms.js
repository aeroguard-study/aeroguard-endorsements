/* "Terms to know" boxes for the Private Pilot course.
   Kept in its own file so lessons.js (generated from the PowerPoints) can be regenerated without losing them.
   Each entry: lesson id, section id, where to put it, and the box.
     at:'start'     = first thing in the section
     after:'text'   = right after the paragraph (or key/aom box) that starts with this text
     before:'text'  = right before the paragraph that starts with this text
   Box: {t:'terms', title, svg:[html...], items:[[term, meaning], ...]}  (meanings may use basic html) */
(function(){
var C=window.COURSE;if(!C||!C.L)return;

var PLANE='<svg viewBox="0 0 520 384" role="img" aria-label="Top view of an airplane with the main parts labeled" xmlns="http://www.w3.org/2000/svg">'
+'<g class="tp-body"><path d="M260 38 C272 40 282 70 282 120 L282 255 C282 285 272 300 266 314 L254 314 C248 300 238 285 238 255 L238 120 C238 70 248 40 260 38Z"/>'
+'<path d="M40 118 L238 118 L238 168 L40 168 Z"/><path d="M282 118 L480 118 L480 168 L282 168 Z"/>'
+'<path d="M196 276 L324 276 L324 306 L196 306 Z"/><line x1="222" y1="36" x2="298" y2="36" class="tp-prop"/></g>'
+'<g class="tp-hi"><path d="M40 118 L480 118" /><path d="M40 168 L480 168"/></g>'
+'<g class="tp-surf"><rect x="44" y="160" width="86" height="8" rx="1"/><rect x="390" y="160" width="86" height="8" rx="1"/>'
+'<rect x="140" y="160" width="92" height="8" rx="1"/><rect x="288" y="160" width="92" height="8" rx="1"/><rect x="200" y="298" width="120" height="8" rx="1"/></g>'
+'<g class="tp-ln"><path d="M130 118 L96 70"/><path d="M130 168 L96 214"/><path d="M238 143 L212 100"/><path d="M80 164 L58 262"/><path d="M186 164 L186 236"/>'
+'<path d="M320 302 L370 332"/><path d="M262 36 L372 20"/><path d="M270 200 L372 200"/></g>'
+'<g class="tp-tx"><text x="40" y="62">Leading edge</text><text x="30" y="226">Trailing edge</text>'
+'<text x="6" y="108" class="tp-sm">Wingtip</text><text x="150" y="92">Wing root</text><text x="38" y="278">Aileron</text><text x="140" y="252">Flap</text>'
+'<text x="376" y="338">Horizontal tail</text><text x="376" y="354" class="tp-sm">stabilizer + elevator</text><text x="376" y="369" class="tp-sm">(Archer: stabilator)</text><text x="376" y="24">Propeller</text><text x="376" y="204">Fuselage</text></g>'
+'<g class="tp-dim"><path d="M500 118 L500 168"/><path d="M494 118 L506 118"/><path d="M494 168 L506 168"/><text x="486" y="148" text-anchor="end" class="tp-sm">chord</text></g></svg>';

var FOIL='<svg viewBox="0 0 520 200" role="img" aria-label="Side view of a wing cross-section (an airfoil) with the leading edge, trailing edge, chord and camber labeled" xmlns="http://www.w3.org/2000/svg">'
+'<path class="af-body" d="M70 104 C86 56 200 44 462 108 C300 118 130 150 70 104Z"/>'
+'<path class="af-chord" d="M70 104 L462 108"/><path class="af-camber" d="M70 104 C170 70 330 84 462 108"/>'
+'<g class="tp-ln"><path d="M70 104 L40 150"/><path d="M462 108 L490 150"/><path d="M270 70 L270 24"/><path d="M280 116 L330 168"/><path d="M200 99 L150 168"/></g>'
+'<path class="af-wind" d="M6 104 L50 104 M42 98 L50 104 L42 110"/>'
+'<g class="tp-tx"><text x="4" y="168">Leading edge</text><text x="410" y="168">Trailing edge</text><text x="190" y="18">Upper surface</text>'
+'<text x="300" y="186">Lower surface</text><text x="92" y="186" class="tp-sm">(rounded front)</text><text x="418" y="186" class="tp-sm">(thin, sharp rear)</text>'
+'<text x="8" y="90" class="tp-sm">relative wind</text><text x="316" y="76" class="tp-sm tp-or">camber line</text><text x="316" y="128" class="tp-sm">chord line</text></g></svg>';

var T={
'1.1':[
 {sec:'a',at:'start',box:{title:'Terms to know',items:[
  ['Crankshaft','The engine\u2019s main rotating shaft. The pistons push on it and turn it, much like your legs turn a bicycle crank.'],
  ['Displacement','The total volume the pistons sweep through in all the cylinders, in cubic inches here. A bigger number generally means a bigger engine.'],
  ['Horizontally opposed','The cylinders lie flat, half on each side of the crankshaft, facing each other. It is also called a \u201cflat\u201d engine.'],
  ['Direct-drive','The propeller is attached straight to the crankshaft, so it turns at the same speed as the engine.'],
  ['Fixed-pitch propeller','A propeller whose blades are set at one angle that cannot be changed in flight.'],
  ['RPM','Revolutions per minute: how fast the engine and propeller are turning. The tachometer shows it.'],
  ['Air-cooled','Cooled by air flowing over the cylinders rather than by liquid coolant and a radiator, like a car has.']]}},
 {sec:'b',at:'start',box:{title:'Terms to know',items:[
  ['Grounded','Connected electrically to the airplane\u2019s metal structure, so the electricity is shorted away instead of making a spark. That is how the ignition switch shuts a magneto off.'],
  ['Mixture','The ratio of fuel to air going into the engine. <b>Rich</b> means more fuel, <b>lean</b> means less fuel.'],
  ['Manifold pressure','The air pressure inside the engine\u2019s intake pipes. More manifold pressure means more air and fuel reach the cylinders, and more power.'],
  ['Cylinder head temperature (CHT)','How hot the tops of the cylinders are. It is one of the best warnings of overheating and detonation.'],
  ['Flame front','The leading edge of the burning mixture as the flame spreads across the cylinder.']]}},
 {sec:'c',after:'The Archer is a low-wing airplane',box:{title:'Parts of the airplane',svg:[PLANE,FOIL],items:[
  ['Fuselage','The main body of the airplane, where the people and cargo ride and the wings and tail attach.'],
  ['Wing root and wingtip','The root is where the wing joins the fuselage. The tip is the outer end.'],
  ['Leading edge','The front edge of a wing or tail surface, the part that meets the air first. In the Archer the fuel tanks sit inside the wings behind the leading edge, and the stall warning vane is on the left wing\u2019s leading edge.'],
  ['Trailing edge','The rear edge, where the air leaves the surface. Ailerons, flaps and elevators are hinged to it.'],
  ['Chord','The straight line from the leading edge to the trailing edge. The word also means the width of the wing measured that way.'],
  ['Airfoil','The cross-section shape of a wing, propeller blade or tail surface, shaped to make lift when air flows past it.'],
  ['Camber','The curve of an airfoil. More camber (more curve) makes more lift and also more drag.'],
  ['Empennage','The tail assembly: the fin, rudder and horizontal tail.'],
  ['Low-wing, high-wing','Whether the wings attach at the bottom or the top of the fuselage. The Archer is a low-wing airplane.']]}},
 {sec:'c',before:'Fuel grades.',box:{title:'Terms to know',items:[
  ['Avgas, Jet-A','Avgas is the gasoline made for piston engines. Jet-A is kerosene-type fuel for turbine engines.'],
  ['Octane (grade)','A rating of how well a fuel resists detonation. A higher grade resists it better, which is why you never go lower.'],
  ['Usable fuel','The fuel you can actually burn. A small amount is trapped in the tank and cannot reach the engine, which is why the tanks hold 25 gallons but only 24 are usable.'],
  ['Contaminant','Anything in the fuel that should not be there: water, dirt or the wrong fuel.'],
  ['Condensation','Moisture from the air that turns into water droplets on cold surfaces, including the inside walls of a half-empty tank.']]}},
 {sec:'d',at:'start',box:{title:'Terms to know',items:[
  ['Induction system','Everything that brings air (and fuel) into the cylinders: air filter, carburetor or injectors, and the intake pipes.'],
  ['Venturi','A narrowed section of a tube. Air speeds up as it squeezes through, and its pressure drops.'],
  ['Vaporize','To change from a liquid to a gas. Fuel must vaporize to burn, and doing so cools the air around it.'],
  ['Relative humidity','How much water vapor the air holds compared with the most it could hold at that temperature.'],
  ['Throttle valve','The plate in the intake that opens and closes to let more or less air through. The throttle lever moves it.']]}},
 {sec:'e',at:'start',box:{title:'Terms to know',items:[
  ['Sump','The reservoir at the bottom of the engine where the oil collects. In a wet-sump system the oil is stored there.'],
  ['Green arc, red line','Markings on a gauge. The green arc is the normal operating range. A red line is a limit you must not go past.'],
  ['psi','Pounds per square inch, the unit used for oil pressure.'],
  ['Normally aspirated','An engine that breathes air at the outside pressure, with no turbocharger or supercharger to boost it.']]}}
],
'1.2':[
 {sec:'a',at:'start',box:{title:'Terms to know',items:[
  ['Control surface','A hinged part of the wing or tail that the pilot moves to change how the airplane flies.'],
  ['Aileron','A control surface hinged to the trailing edge near each wingtip. They move in opposite directions to roll the airplane.'],
  ['Elevator','A control surface hinged to the trailing edge of the horizontal tail. It raises or lowers the nose.'],
  ['Rudder','A control surface hinged to the trailing edge of the vertical fin. It swings the nose left or right.'],
  ['Roll, pitch, yaw','<b>Roll:</b> tipping one wing down. <b>Pitch:</b> nose up or nose down. <b>Yaw:</b> the nose swinging left or right, like a door turning on its hinges.'],
  ['Deflect','To move a control surface away from its neutral position.'],
  ['Lift and drag','<b>Lift</b> is the force a wing makes that holds the airplane up. <b>Drag</b> is the force that resists the airplane\u2019s motion through the air.'],
  ['Camber','The curve of the wing. Bending it more makes more lift and more drag. (Leading edge, trailing edge and camber are shown in Lesson 1.1.)']]}},
 {sec:'a',before:'Conventional tails sit in',box:{title:'Terms to know',items:[
  ['Horizontal stabilizer, vertical fin','The fixed surfaces of the tail that keep the airplane steady. The elevator and rudder are hinged to them.'],
  ['Center of gravity (CG)','The balance point of the airplane. Loading decides where it is.'],
  ['Downwash','Air pushed downward behind a wing as it makes lift.'],
  ['Slipstream','The spiraling stream of air the propeller blows back over the airplane.'],
  ['Angle of attack','The angle between the wing\u2019s chord line and the oncoming air. More angle makes more lift, up to the point where the wing stalls.'],
  ['Wake','The disturbed, turbulent air left behind a surface. A surface sitting in it is \u201cblanketed\u201d and works poorly.']]}},
 {sec:'b',at:'start',box:{title:'Terms to know',items:[
  ['Stall','The wing\u2019s angle of attack gets so high that the smooth airflow breaks away from the top of the wing and lift drops sharply. It is about angle, not engine power.'],
  ['Separation','Airflow peeling away from a surface instead of following it smoothly. It is what causes a stall.'],
  ['Lift coefficient','A number that describes how much lift a wing makes at a given angle of attack and shape. A higher maximum means the wing can fly slower before it stalls.'],
  ['Tab','A small hinged surface on the trailing edge of a larger control surface, used to trim it or change how it feels.'],
  ['Slot, slat','A slot is a gap near the leading edge that lets air flow through. A slat is a movable leading-edge section that opens to make that gap.'],
  ['STOL','Short takeoff and landing. STOL airplanes can use very short runways.'],
  ['High-lift device','Anything that adds lift at low speed: flaps, slats and similar parts.']]}},
 {sec:'c',at:'start',box:{title:'Terms to know',items:[
  ['Tricycle gear','Two main wheels under the airplane and a third wheel under the nose, like the Archer.'],
  ['Tailwheel (conventional) gear','Two main wheels forward of the center of gravity and a small wheel at the tail.'],
  ['Directional stability','The tendency to keep going straight on its own, on the ground or in the air.'],
  ['Ground loop','A sharp, uncontrolled turn on the ground, usually in a tailwheel airplane, that can swing the wingtip into the pavement.'],
  ['Oleo strut','A landing gear leg that uses oil and compressed air to absorb the shock of landing.'],
  ['Endorsement','A signed logbook entry by an instructor saying you have received training or are qualified to do something.'],
  ['Firewall','The fire-resistant wall between the engine and the cabin.']]}},
 {sec:'d',at:'start',box:{title:'Terms to know',items:[
  ['Direct current (DC), alternating current (AC)','DC flows one way, like from a battery. AC reverses direction many times a second. Airplane equipment runs on DC.'],
  ['Circuit','A complete loop that electricity can flow around, from the source, through the equipment and back.'],
  ['Load','Anything that uses electricity: lights, radios, pumps.'],
  ['Avionics','The aircraft\u2019s electronics: radios, GPS, transponder and displays.'],
  ['Master switch','The main switch that connects the battery to the rest of the electrical system.']]}},
 {sec:'e',at:'start',box:{title:'Terms to know',items:[
  ['MSL','Mean sea level. An altitude \u201cMSL\u201d is measured above sea level, not above the ground.'],
  ['Cabin pressure altitude','The altitude the cabin air pressure matches. In an unpressurized airplane like the Archer it is the same as the airplane\u2019s altitude.'],
  ['Flight level (FL)','A high altitude given in hundreds of feet with the altimeter set to 29.92. FL180 means 18,000 ft.'],
  ['Hypoxia','Not enough oxygen reaching the body, including the brain. It dulls judgment, often without the pilot noticing.'],
  ['ppm','Parts per million, a way to state how concentrated a gas such as carbon monoxide is.'],
  ['Exhaust manifold','The pipes that collect hot exhaust gas from the cylinders.'],
  ['Cannula','A soft tube with two small prongs that sit in the nostrils to deliver oxygen.']]}}
],
'1.3':[
 {sec:'a',at:'start',box:{title:'Terms to know',items:[
  ['Static pressure','The pressure of the still air around the airplane. It falls as you climb.'],
  ['Pitot (ram) pressure','Static pressure plus the extra pressure made by air being rammed into the open front of the pitot tube. It grows with airspeed.'],
  ['Port','A small opening that lets outside air into an instrument line.'],
  ['Inches of mercury (in. Hg)','The unit US pilots use for air pressure and for the altimeter setting. Standard sea-level pressure is 29.92 in. Hg.'],
  ['Standard atmosphere','An agreed model of the air: 29.92 in. Hg and 15\u00b0C at sea level, cooling about 2\u00b0C per 1,000 ft.'],
  ['Altimeter setting','The current local sea-level pressure that you dial into the altimeter so it reads correctly.'],
  ['Calibrated','Adjusted so that an instrument reads correctly against a known standard.']]}},
 {sec:'b',before:'VNE is 154 KIAS',box:{title:'Terms to know',items:[
  ['Knot','One nautical mile per hour, about 1.15 mph. Airspeed is measured in knots.'],
  ['Groundspeed','How fast the airplane moves over the ground. Wind makes it differ from airspeed.'],
  ['V-speeds','Named speeds, written as a V with a subscript, that mark limits and best performance.'],
  ['VS0, VS1','The stall speed with flaps down (VS0) and in a clean configuration (VS1).'],
  ['VFE','Maximum speed with flaps extended.'],
  ['VNO','Maximum structural cruising speed. Do not exceed it except in smooth air.'],
  ['VNE','Never-exceed speed. The red line.'],
  ['VA, VX, VY','Maneuvering speed, best angle of climb and best rate of climb.'],
  ['Arc and radial line','Colored markings on the airspeed indicator: an arc is a range of speeds and a radial line is a single limit.']]}},
 {sec:'c',at:'start',box:{title:'Terms to know',items:[
  ['Placard','A printed label in the cockpit giving a limit or an instruction.'],
  ['Pitot heat','An electric heater in the pitot tube that melts ice so it cannot block the opening.'],
  ['Alternate static source','A backup valve that gives the instruments cabin air if the outside static ports clog.'],
  ['Visible moisture','Cloud, rain, snow, fog or anything else you can see that is made of water.']]}},
 {sec:'d',at:'start',box:{title:'Terms to know',items:[
  ['Steam gauges','Traditional round dial instruments, as opposed to a glass screen display.'],
  ['G1000','The Garmin glass-cockpit system: flight instruments and engine data on screens instead of dials.'],
  ['PFD, MFD','The primary flight display (the main flight instruments) and the multi-function display (map, engine data and other pages).'],
  ['EIS','Engine indication system: the engine gauges shown on the display.'],
  ['OAT','Outside air temperature.'],
  ['Transponder','A radio that answers air traffic control radar with a code and your altitude.'],
  ['Autopilot','Equipment that flies the airplane for you by moving the controls.']]}}
],
'1.4':[
 {sec:'a',at:'start',box:{title:'Terms to know',items:[
  ['Attitude','Which way the airplane is pointing relative to the horizon: nose up or down (pitch) and how far it is banked (roll).'],
  ['Heading','The compass direction the nose is pointing.'],
  ['Gimbal','A set of rings that lets a mounted object tilt freely in any direction. A gyro sits in gimbals.'],
  ['Rotor','The spinning wheel in a gyroscope.'],
  ['Suction','Pressure lower than the air outside. The vacuum pump makes it, and the gauge reads it in inches of mercury.']]}},
 {sec:'b',at:'start',box:{title:'Terms to know',items:[
  ['Bank','Tilting the airplane to one side: one wing low, one wing high.'],
  ['Horizon','The line where the earth and sky seem to meet. It is the pilot\u2019s main reference for attitude.'],
  ['Inertia','The tendency of an object to keep doing what it is already doing, moving or standing still, until a force changes it.'],
  ['Rate of turn','How quickly the nose is swinging, in degrees per second.'],
  ['Tumble','What happens when a gyro is turned past its limits: it flips over and stops giving good readings.']]}},
 {sec:'c',at:'start',box:{title:'Terms to know',items:[
  ['True north, magnetic north','True north is the geographic North Pole. Magnetic north is where a compass points, in a different place.'],
  ['Latitude','How far north or south of the equator a place is, in degrees.'],
  ['Lubber line','The fixed mark on the compass that you read the heading against.'],
  ['Damping','Slowing down oscillation. The compass fluid does this so the card does not swing wildly.'],
  ['Isogonic line','A line on a chart joining places with the same magnetic variation.']]}},
 {sec:'d',at:'start',box:{title:'Terms to know',items:[
  ['Solid-state','Built from electronic parts with no moving pieces to wear out.'],
  ['Accelerometer','A sensor that measures changes in speed and direction of motion.'],
  ['HSI','Horizontal situation indicator: the heading display on the PFD, with course information.'],
  ['Alignment','The short start-up period when the AHRS finds out which way is up and which way is north. Keep the airplane still.'],
  ['Red X','The way the G1000 shows that a display has no valid data from a sensor.']]}}
]};

function plain(h){return String(h||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim()}
Object.keys(T).forEach(function(id){var L=C.L[id];if(!L)return;
 T[id].forEach(function(e){var s=L.sections.filter(function(x){return x.id===e.sec})[0];if(!s){if(window.console)console.warn('terms.js: no section',id,e.sec);return}
  var box={t:'terms',title:e.box.title,svg:e.box.svg,items:e.box.items},idx=-1,i;
  if(e.at==='start')idx=0;
  else{var key=e.after||e.before;for(i=0;i<s.blocks.length;i++){var b=s.blocks[i];if((b.t==='p'||b.t==='key'||b.t==='aom')&&plain(b.x).indexOf(key)===0){idx=e.after?i+1:i;break}}}
  if(idx<0){if(window.console)console.warn('terms.js: anchor not found',id,e.sec,e.after||e.before);return}
  s.blocks.splice(idx,0,box)})});
})();
