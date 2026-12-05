/*
  Jofeg product catalogue and services.
  ---------------------------------------------------------------
  HOW TO EDIT
  - Add a product: copy a line in PRODUCTS and give it a new unique id.
    [id, name, short spec, category id, drawing, drawing option, drawing label, price?]
    Leave price out to use DEFAULT_PRICE from config.js, or set a number (e.g. 250).
  - Categories: CATEGORIES = [id, display name, drawing used on the category tile, description]
  - Drawings live in art.js (cable, switch, socket, breaker, db, bulb, ...).
*/
(function(J){
const CATEGORIES = [
  ['cables','Cables & wires','cable','Copper single-core, twin & earth, flexible, armoured, TV and network cable. Sold by the roll or by the metre.'],
  ['switches','Switches & sockets','socket','Light switches, 13A and 15A sockets, isolators and cooker units for every room.'],
  ['breakers','Breakers & protection','breaker','MCBs, RCCBs, changeover switches and surge protection to keep circuits safe.'],
  ['boards','Distribution boards','db','Single-phase and three-phase consumer units and meter boxes.'],
  ['lighting','Lighting','bulb','Energy-saving LED bulbs, tubes, flood lights and fittings for indoors and out.'],
  ['conduit','Conduits & fittings','conduit','PVC conduit, trunking, boxes, bends and all the small fittings that finish a job.'],
  ['tools','Tools & testers','meter','Testers, meters and hand tools for electricians and DIY.'],
  ['appliances','Appliances & power','fan','Fans, air conditioners, stabilizers, inverters and home appliances.']
];
const RAW = [
  ['c1','1.5mm² single core cable','100m roll · red, black or blue · lighting circuits','cables','cable','#d62b2b'],
  ['c2','2.5mm² single core cable','100m roll · socket circuits','cables','cable','#1f5fd1'],
  ['c3','4mm² single core cable','100m roll · cookers, heaters','cables','cable','#222b38'],
  ['c4','6mm² single core cable','100m roll · AC and sub-mains','cables','cable','#e6b400'],
  ['c5','10mm² single core cable','50m roll · main supply','cables','cable','#d62b2b'],
  ['c6','16mm² single core cable','50m roll · meter to board','cables','cable','#222b38'],
  ['c7','Earth cable 6mm²','Green/yellow · 100m roll','cables','cable','#3aa04a'],
  ['c8','1.5mm² twin & earth flat cable','100m · surface wiring','cables','cable','#9aa3b2'],
  ['c9','2.5mm² twin & earth flat cable','100m · surface wiring','cables','cable','#b8bfcc'],
  ['c10','3-core flexible cord 1.5mm²','Per metre · appliances and extensions','cables','cable','#f2f2f2'],
  ['c11','Armoured cable 4mm² 3-core','Per metre · underground runs','cables','cable','#2c2f36'],
  ['c12','Coaxial TV cable','100m roll · satellite and antenna','cables','cable','#e8e8e8'],
  ['c13','Cat6 network cable','305m box · internet and CCTV','cables','cable','#2f7fe0'],
  ['s1','1-gang 1-way switch','10A · white plate','switches','switch',1],
  ['s2','2-gang 1-way switch','10A · white plate','switches','switch',2],
  ['s3','3-gang 1-way switch','10A · white plate','switches','switch',3],
  ['s4','1-gang 2-way switch','10A · stair and corridor lights','switches','switch',1],
  ['s5','13A single switched socket','UK 3-pin · white','switches','socket',1],
  ['s6','13A double switched socket','UK 3-pin · white','switches','socket',2],
  ['s7','15A round-pin socket','For heavy appliances','switches','round',1],
  ['s8','USB double socket','13A × 2 with 2 USB ports','switches','socket',2],
  ['s9','20A double-pole isolator','For AC and water heaters','switches','switch',1],
  ['s10','45A cooker control unit','With 13A socket','switches','socket',1],
  ['s11','Dimmer switch','400W · rotary','switches','dimmer',1],
  ['s12','TV / aerial socket','Single coax outlet','switches','tv',1],
  ['s13','Bell push and door chime','Wired set','switches','switch',1],
  ['b1','MCB 10A single pole','Type C · lighting circuits','breakers','breaker',1,'10'],
  ['b2','MCB 16A single pole','Type C · socket circuits','breakers','breaker',1,'16'],
  ['b3','MCB 20A single pole','Type C','breakers','breaker',1,'20'],
  ['b4','MCB 32A single pole','Type C · cooker, AC','breakers','breaker',1,'32'],
  ['b5','MCB 63A double pole','Main incomer','breakers','breaker',2,'63'],
  ['b6','RCCB 40A 30mA','Earth leakage protection','breakers','breaker',2,'40'],
  ['b7','Changeover switch 63A','Mains / generator','breakers','breaker',4,'63'],
  ['b8','Surge protection device','Type 2 · 40kA','breakers','breaker',2,'SPD'],
  ['b9','Main isolator 100A','Double pole','breakers','breaker',2,'100'],
  ['d1','4-way distribution board','Single phase · surface mount','boards','db',4],
  ['d2','8-way distribution board','Single phase · surface mount','boards','db',8],
  ['d3','12-way distribution board','Single phase · flush or surface','boards','db',12],
  ['d4','12-way TPN board','Three phase · commercial','boards','db',12,'navy'],
  ['d5','Prepaid meter box','Weatherproof enclosure','boards','db',2],
  ['l1','LED bulb 9W E27','Screw base · daylight','lighting','bulb'],
  ['l2','LED bulb 12W B22','Pin base · daylight','lighting','bulb'],
  ['l3','LED bulb 18W','Screw base · extra bright','lighting','bulb'],
  ['l4','LED tube 4ft 18W','T8 with fitting','lighting','tube'],
  ['l5','LED batten 4ft 36W','Surface mount','lighting','tube'],
  ['l6','LED flood light 50W','Outdoor · IP65','lighting','flood'],
  ['l7','LED flood light 100W','Outdoor · IP65','lighting','flood'],
  ['l8','Ceiling light, round','24W LED · surface','lighting','ceiling'],
  ['l9','Bulkhead security light','Outdoor wall · IP65','lighting','ceiling'],
  ['l10','Lamp holder','Batten or pendant · B22 / E27','lighting','holder'],
  ['k1','PVC conduit pipe 20mm','3m length','conduit','conduit'],
  ['k2','PVC conduit pipe 25mm','3m length','conduit','conduit'],
  ['k3','Flexible conduit 20mm','Per metre','conduit','flex'],
  ['k4','Conduit bend 20mm','Pack of 10','conduit','bend'],
  ['k5','Conduit coupler 20mm','Pack of 10','conduit','bend'],
  ['k6','Junction box 20mm','4-way circular','conduit','jbox'],
  ['k7','Pattress box','1-gang flush / surface','conduit','box'],
  ['k8','Mini trunking 25×16','2m length · with lid','conduit','conduit'],
  ['k9','Cable clips','Pack of 100','conduit','clips'],
  ['k10','Insulation tape','Assorted colours','conduit','tape'],
  ['k11','Cable ties','Pack of 100 · 200mm','conduit','clips'],
  ['k12','Terminal connector strip','15A · 12-way','conduit','strip'],
  ['t1','Tester screwdriver','Mains voltage indicator','tools','tester'],
  ['t2','Digital multimeter','AC/DC volts, amps, continuity','tools','meter'],
  ['t3','Wire stripper','Adjustable','tools','pliers'],
  ['t4','Combination pliers','8 inch · insulated','tools','pliers'],
  ['a1','Extension board 4-way','With switch and 3m cord','appliances','ext'],
  ['a2','Ceiling fan 56"','3-blade with regulator','appliances','fan'],
  ['a3','Standing fan 16"','Oscillating','appliances','fan'],
  ['a4','Split air conditioner 1.5HP','Installation available','appliances','ac'],
  ['a5','Voltage stabilizer 2000VA','Protects fridges and TVs','appliances','stab'],
  ['a6','Inverter 1.5kVA','Backup power','appliances','stab'],
  ['a7','Electric kettle 1.7L','Stainless','appliances','kettle'],
  ['a8','Pressing iron','Dry iron · 1000W','appliances','iron'],
  ['a9','Instant water heater','Shower · with isolator','appliances','stab']
];
const PRODUCTS = RAW.map(([id,n,s,c,a,o,o2,p])=>({id,n,s,c,a,o,o2,p:typeof p=='number'?p:J.config.DEFAULT_PRICE}));

/* Items customers usually need together (shown as "Often bought with") */
const RELATED = {
  cables:['k1','k9','k10','k12'],
  switches:['k7','c1','c2','t1'],
  breakers:['d2','b6','c7','t1'],
  boards:['b1','b2','b6','b5'],
  lighting:['l10','s1','c1','k6'],
  conduit:['k4','k5','k6','k7'],
  tools:['t1','t2','t3','k10'],
  appliances:['a1','a5','s9','b4']
};

/* Services: [title, photo or '', bullet points, icon path for services without a photo] */
const SERVICES = [
  ['Electrical installation','img/svc-install.jpg',['Domestic and commercial wiring','Industrial installations','New building installations','Electrical renovations']],
  ['Panel installation & maintenance','img/svc-panel.jpg',['Distribution board installation','Control panel installation','Panel servicing and maintenance','Circuit breaker replacement']],
  ['Fault diagnosis & troubleshooting','img/svc-fault.jpg',['Electrical fault detection','Short circuit troubleshooting','Power failure investigations','Electrical safety inspections']],
  ['Air conditioner installation','img/svc-ac.jpg',['Residential and commercial AC','AC replacement and relocation','AC maintenance and servicing']],
  ['Transformer services','',['Transformer installation','Maintenance and testing','Connection to the grid'],'M7 4h10v4H7zM5 8h14v10H5zM8 18v3M16 18v3M9 12h6M9 15h6M12 1v3'],
  ['Backup & power solutions','',['Generator changeover wiring','Inverters and UPS','Voltage stabilizers'],'M7 7h10v12H7zM10 4h4v3M13 10l-3 4h4l-3 4'],
  ['Consultancy & supervision','',['Electrical design and load estimates','Bill of materials for projects','Site supervision for contractors'],'M4 20V8l8-4 8 4v12M9 20v-6h6v6M9 10h6'],
  ['Supply of electrical materials','img/shop-materials.jpg',['Cables and wires','Switches, sockets and breakers','Distribution boards and fittings','Bulk supply for contractors']]
];

J.CATEGORIES=CATEGORIES;J.PRODUCTS=PRODUCTS;J.RELATED=RELATED;J.SERVICES=SERVICES.map(s=>[s[0],s[1].replace('img/','assets/img/'),s[2],s[3]]);
})(window.Jofeg=window.Jofeg||{});
