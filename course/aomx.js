/* "From the Archer III AOM" chips next to each system lead-in (lesson 1.2).
   Text is copied from the AOM study data (aom/questions.js) and keeps its section and page reference.
   v: B = both aircraft, S = standard 6-pack aircraft, G = G1000 aircraft. Kept apart from lessons.js. */
(function(){
var C=window.COURSE;if(!C)return;
var D=[
{
"k": "ailerons and adverse yaw",
"rows": [
{
"v": "B",
"x": "The stall strip is on the leading edge of each wing and causes the wing root to stall first, keeping the ailerons effective.",
"r": "Sec 4.1, p. 12"
}
]
},
{
"k": "elevator, t-tail, stabilator, canard",
"rows": [
{
"v": "B",
"x": "The stabilator trim tab is an anti-servo tab, meaning it moves in the same direction as the stabilator.",
"r": "Sec 4.1, p. 17"
},
{
"v": "B",
"x": "There are nine static wicks: two on each aileron, one on each flap, one on the rudder and two on the stabilator.",
"r": "Sec 4.1, p. 17"
}
]
},
{
"k": "how pitch and yaw work",
"rows": [
{
"v": "B",
"x": "The stabilator trim tab is actuated by a control wheel on the floor between the front seats and the rudder trim knob is on the right side of the pedestal.",
"r": "Sec 7, p. 8"
}
]
},
{
"k": "trim: let the airplane hold the attitude",
"rows": [
{
"v": "B",
"x": "The stabilator trim tab is actuated by a control wheel on the floor between the front seats and the rudder trim knob is on the right side of the pedestal.",
"r": "Sec 7, p. 8"
},
{
"v": "B",
"x": "The stabilator trim tab is an anti-servo tab, meaning it moves in the same direction as the stabilator.",
"r": "Sec 4.1, p. 17"
}
]
},
{
"k": "flaps, leading-edge devices and spoilers",
"rows": [
{
"v": "B",
"x": "The flaps are manual, spring-loaded to the up position, and have three extended positions: 10, 25 and 40 degrees.",
"r": "Sec 7, p. 8"
},
{
"v": "B",
"x": "The flap will not support a step load except when in the full up position, on the right side.",
"r": "Sec 7, p. 8"
},
{
"v": "B",
"x": "The white arc is the flap operating range, VSO to VFE, 45 to 102 KIAS.",
"r": "Sec 2, p. 8"
},
{
"v": "B",
"x": "VFE is 102 KIAS, the top of the white arc.",
"r": "Sec 2, p. 7"
}
]
},
{
"k": "the stall warning system",
"rows": [
{
"v": "B",
"x": "The stall warning horn activates 5-10 knots above stall and is checked by turning the master ON and lifting the detector.",
"r": "Sec 7, p. 23"
},
{
"v": "B",
"x": "The horn is activated by a lift detector on the leading edge of the left wing.",
"r": "Sec 7, p. 23"
},
{
"v": "B",
"x": "The stall strip is on the leading edge of each wing and causes the wing root to stall first, keeping the ailerons effective.",
"r": "Sec 4.1, p. 12"
}
]
},
{
"k": "tailwheel vs tricycle, oleo struts",
"rows": [
{
"v": "B",
"x": "The nose gear steers through a 20° arc each side of center. Normal strut extension is 3.25 in (nose) and 4.50 in (main).",
"r": "Sec 7, p. 6"
},
{
"v": "B",
"x": "The main gear strut should show 4.25-4.75 inches of extension and the nose gear 3 to 3.5 inches.",
"r": "Sec 4.1, pp. 13-14"
}
]
},
{
"k": "brakes: independent left and right",
"rows": [
{
"v": "B",
"x": "The two main gear have hydraulic disc brakes, operated by dual toe brakes on the top of the rudder pedals.",
"r": "Sec 7, p. 6"
},
{
"v": "B",
"x": "The parking brake is set by pulling the brake lever back, depressing the knob on the left side of the handle, and releasing the lever.",
"r": "Sec 7, p. 6"
},
{
"v": "B",
"x": "Braking power is proportional to pedal pressure, but excessive braking may cause wheel locking and loss of directional control.",
"r": "Sec 7, p. 6"
},
{
"v": "B",
"x": "All five brake cylinders share a common reservoir located on the firewall inside the engine compartment.",
"r": "Sec 7, p. 6"
}
]
},
{
"k": "volts, amps and the battery",
"rows": [
{
"v": "B",
"x": "The 28-volt electrical system includes a 24-volt battery and a 70-amp alternator.",
"r": "Sec 7, p. 16"
},
{
"v": "B",
"x": "An external battery can be connected to crank the engine without having to access the airplane’s battery.",
"r": "Sec 7, p. 22"
},
{
"v": "B",
"x": "The alternator is rated to a maximum of 70 amps.",
"r": "Sec 2, p. 10"
}
]
},
{
"k": "the alternator and voltage regulator",
"rows": [
{
"v": "B",
"x": "The regulator keeps bus voltage at 28 volts and removes the alternator from the circuit if output exceeds 32 volts.",
"r": "Sec 7, p. 16"
},
{
"v": "S",
"x": "ALTERNATOR INOP indicates the switch is off (or on with an inoperative alternator).",
"r": "Sec 7, p. 14"
},
{
"v": "S",
"x": "The light indicates bus voltage dropped from 28 volts to the 24 volts of the battery.",
"r": "Sec 7, p. 14"
},
{
"v": "G",
"x": "On G1000 aircraft an overvoltage removal results in an ALTR FAIL warning CAS message.",
"r": "Sec 7, p. 16"
}
]
},
{
"k": "buses, breakers and switches",
"rows": [
{
"v": "B",
"x": "AeroGuard limits a circuit breaker to one reset unless maintenance or a checklist directs otherwise.",
"r": "Sec 2, p. 10"
},
{
"v": "G",
"x": "The emergency battery provides a minimum of 30 minutes of power to the emergency bus equipment.",
"r": "Sec 7, p. 16"
},
{
"v": "G",
"x": "The emergency bus provides standby instrument functions, PFD functions (nav/com 1 only) and the audio panel.",
"r": "Sec 7, p. 16"
}
]
},
{
"k": "reading the ammeter",
"rows": [
{
"v": "B",
"x": "The digital ammeter displays in amperes the load on the alternator and does not indicate battery discharge.",
"r": "Sec 7, p. 18"
},
{
"v": "S",
"x": "Alternator failure shows as a zero ammeter reading. Actuate a device like the landing light; if the ammeter does not rise, the alternator has failed.",
"r": "Sec 3.1, p. 7"
}
]
},
{
"k": "cabin heat, carbon monoxide and air conditioning",
"rows": [
{
"v": "B",
"x": "Heat is provided by a heater muff attached to the exhaust system.",
"r": "Sec 7, p. 22"
},
{
"v": "B",
"x": "At full throttle the compressor disengages and the scoop retracts for maximum power and climb; it resumes when the throttle is retarded about 1/4 inch.",
"r": "Sec 7, p. 25"
},
{
"v": "B",
"x": "Cooling should be felt within one minute. If the system is not operating in 5 minutes, turn it OFF until the fault is corrected.",
"r": "Sec 7, p. 25"
},
{
"v": "G",
"x": "The red warning is above 200 ppm. The amber caution is 50 ppm or more but less than 200 ppm.",
"r": "Sec 3.2, pp. 4-5"
}
]
}
];
var VL={B:'Both versions',S:'6-pack (Standard)',G:'G1000'};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
C.G=C.G||[];C.AM=C.AM||{};
D.forEach(function(e){
 var mix=e.rows.some(function(r){return r.v!=='B'});var h=e.rows.map(function(r){return '<span class="amr">'+(mix?'<i class="amv amv-'+r.v+'">'+VL[r.v]+'</i> ':'')+esc(r.x)+' <small>'+esc(r.r)+'</small></span>'}).join('');
 C.AM[e.k]=C.G.length;
 C.G.push({k:[],t:'Our Archer III, from the AOM',d:h});
});
})();
