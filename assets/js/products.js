/*
  Jofeg product catalogue and services.
  ---------------------------------------------------------------
  HOW TO EDIT
  - Change a price: find the item below and edit its "price:" value (GH₵).
  - Add a product: copy any product line, give it a new unique id, then set
    price, name, spec (short details) and category (one of the category ids below).
    "art" picks the drawing (see art.js); "look" and "label" tweak the drawing
    (cable colour, number of gangs/poles, breaker rating) and can be left out.
  - Remove a product: delete its line.
  - Categories: CATEGORIES = [id, display name, drawing used on the category tile, description]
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
/* ================= PRODUCTS =================
   Every item has its own price in Ghana cedis (GH₵).
   To change a price, edit the number after "price:" on that item's line.
   Example: price: 450.00  shows as GH₵450.00 on the site.
   ============================================= */
const PRODUCTS_LIST = [
  // ---- Cables & wires ----
  { id: 'c1', price: 1.00, name: '1.5mm² single core cable', spec: '100m roll · red, black or blue · lighting circuits', category: 'cables', art: 'cable', look: '#d62b2b' },
  { id: 'c2', price: 1.00, name: '2.5mm² single core cable', spec: '100m roll · socket circuits', category: 'cables', art: 'cable', look: '#1f5fd1' },
  { id: 'c3', price: 1.00, name: '4mm² single core cable', spec: '100m roll · cookers, heaters', category: 'cables', art: 'cable', look: '#222b38' },
  { id: 'c4', price: 1.00, name: '6mm² single core cable', spec: '100m roll · AC and sub-mains', category: 'cables', art: 'cable', look: '#e6b400' },
  { id: 'c5', price: 1.00, name: '10mm² single core cable', spec: '50m roll · main supply', category: 'cables', art: 'cable', look: '#d62b2b' },
  { id: 'c6', price: 1.00, name: '16mm² single core cable', spec: '50m roll · meter to board', category: 'cables', art: 'cable', look: '#222b38' },
  { id: 'c7', price: 1.00, name: 'Earth cable 6mm²', spec: 'Green/yellow · 100m roll', category: 'cables', art: 'cable', look: '#3aa04a' },
  { id: 'c8', price: 1.00, name: '1.5mm² twin & earth flat cable', spec: '100m · surface wiring', category: 'cables', art: 'cable', look: '#9aa3b2' },
  { id: 'c9', price: 1.00, name: '2.5mm² twin & earth flat cable', spec: '100m · surface wiring', category: 'cables', art: 'cable', look: '#b8bfcc' },
  { id: 'c10', price: 1.00, name: '3-core flexible cord 1.5mm²', spec: 'Per metre · appliances and extensions', category: 'cables', art: 'cable', look: '#f2f2f2' },
  { id: 'c11', price: 1.00, name: 'Armoured cable 4mm² 3-core', spec: 'Per metre · underground runs', category: 'cables', art: 'cable', look: '#2c2f36' },
  { id: 'c12', price: 1.00, name: 'Coaxial TV cable', spec: '100m roll · satellite and antenna', category: 'cables', art: 'cable', look: '#e8e8e8' },
  { id: 'c13', price: 1.00, name: 'Cat6 network cable', spec: '305m box · internet and CCTV', category: 'cables', art: 'cable', look: '#2f7fe0' },

  // ---- Switches & sockets ----
  { id: 's1', price: 1.00, name: '1-gang 1-way switch', spec: '10A · white plate', category: 'switches', art: 'switch', look: 1 },
  { id: 's2', price: 1.00, name: '2-gang 1-way switch', spec: '10A · white plate', category: 'switches', art: 'switch', look: 2 },
  { id: 's3', price: 1.00, name: '3-gang 1-way switch', spec: '10A · white plate', category: 'switches', art: 'switch', look: 3 },
  { id: 's4', price: 1.00, name: '1-gang 2-way switch', spec: '10A · stair and corridor lights', category: 'switches', art: 'switch', look: 1 },
  { id: 's5', price: 1.00, name: '13A single switched socket', spec: 'UK 3-pin · white', category: 'switches', art: 'socket', look: 1 },
  { id: 's6', price: 1.00, name: '13A double switched socket', spec: 'UK 3-pin · white', category: 'switches', art: 'socket', look: 2 },
  { id: 's7', price: 1.00, name: '15A round-pin socket', spec: 'For heavy appliances', category: 'switches', art: 'round', look: 1 },
  { id: 's8', price: 1.00, name: 'USB double socket', spec: '13A × 2 with 2 USB ports', category: 'switches', art: 'socket', look: 2 },
  { id: 's9', price: 1.00, name: '20A double-pole isolator', spec: 'For AC and water heaters', category: 'switches', art: 'switch', look: 1 },
  { id: 's10', price: 1.00, name: '45A cooker control unit', spec: 'With 13A socket', category: 'switches', art: 'socket', look: 1 },
  { id: 's11', price: 1.00, name: 'Dimmer switch', spec: '400W · rotary', category: 'switches', art: 'dimmer', look: 1 },
  { id: 's12', price: 1.00, name: 'TV / aerial socket', spec: 'Single coax outlet', category: 'switches', art: 'tv', look: 1 },
  { id: 's13', price: 1.00, name: 'Bell push and door chime', spec: 'Wired set', category: 'switches', art: 'switch', look: 1 },

  // ---- Breakers & protection ----
  { id: 'b1', price: 1.00, name: 'MCB 10A single pole', spec: 'Type C · lighting circuits', category: 'breakers', art: 'breaker', look: 1, label: '10' },
  { id: 'b2', price: 1.00, name: 'MCB 16A single pole', spec: 'Type C · socket circuits', category: 'breakers', art: 'breaker', look: 1, label: '16' },
  { id: 'b3', price: 1.00, name: 'MCB 20A single pole', spec: 'Type C', category: 'breakers', art: 'breaker', look: 1, label: '20' },
  { id: 'b4', price: 1.00, name: 'MCB 32A single pole', spec: 'Type C · cooker, AC', category: 'breakers', art: 'breaker', look: 1, label: '32' },
  { id: 'b5', price: 1.00, name: 'MCB 63A double pole', spec: 'Main incomer', category: 'breakers', art: 'breaker', look: 2, label: '63' },
  { id: 'b6', price: 1.00, name: 'RCCB 40A 30mA', spec: 'Earth leakage protection', category: 'breakers', art: 'breaker', look: 2, label: '40' },
  { id: 'b7', price: 1.00, name: 'Changeover switch 63A', spec: 'Mains / generator', category: 'breakers', art: 'breaker', look: 4, label: '63' },
  { id: 'b8', price: 1.00, name: 'Surge protection device', spec: 'Type 2 · 40kA', category: 'breakers', art: 'breaker', look: 2, label: 'SPD' },
  { id: 'b9', price: 1.00, name: 'Main isolator 100A', spec: 'Double pole', category: 'breakers', art: 'breaker', look: 2, label: '100' },

  // ---- Distribution boards ----
  { id: 'd1', price: 1.00, name: '4-way distribution board', spec: 'Single phase · surface mount', category: 'boards', art: 'db', look: 4 },
  { id: 'd2', price: 1.00, name: '8-way distribution board', spec: 'Single phase · surface mount', category: 'boards', art: 'db', look: 8 },
  { id: 'd3', price: 1.00, name: '12-way distribution board', spec: 'Single phase · flush or surface', category: 'boards', art: 'db', look: 12 },
  { id: 'd4', price: 1.00, name: '12-way TPN board', spec: 'Three phase · commercial', category: 'boards', art: 'db', look: 12, label: 'navy' },
  { id: 'd5', price: 1.00, name: 'Prepaid meter box', spec: 'Weatherproof enclosure', category: 'boards', art: 'db', look: 2 },

  // ---- Lighting ----
  { id: 'l1', price: 1.00, name: 'LED bulb 9W E27', spec: 'Screw base · daylight', category: 'lighting', art: 'bulb' },
  { id: 'l2', price: 1.00, name: 'LED bulb 12W B22', spec: 'Pin base · daylight', category: 'lighting', art: 'bulb' },
  { id: 'l3', price: 1.00, name: 'LED bulb 18W', spec: 'Screw base · extra bright', category: 'lighting', art: 'bulb' },
  { id: 'l4', price: 1.00, name: 'LED tube 4ft 18W', spec: 'T8 with fitting', category: 'lighting', art: 'tube' },
  { id: 'l5', price: 1.00, name: 'LED batten 4ft 36W', spec: 'Surface mount', category: 'lighting', art: 'tube' },
  { id: 'l6', price: 1.00, name: 'LED flood light 50W', spec: 'Outdoor · IP65', category: 'lighting', art: 'flood' },
  { id: 'l7', price: 1.00, name: 'LED flood light 100W', spec: 'Outdoor · IP65', category: 'lighting', art: 'flood' },
  { id: 'l8', price: 1.00, name: 'Ceiling light, round', spec: '24W LED · surface', category: 'lighting', art: 'ceiling' },
  { id: 'l9', price: 1.00, name: 'Bulkhead security light', spec: 'Outdoor wall · IP65', category: 'lighting', art: 'ceiling' },
  { id: 'l10', price: 1.00, name: 'Lamp holder', spec: 'Batten or pendant · B22 / E27', category: 'lighting', art: 'holder' },

  // ---- Conduits & fittings ----
  { id: 'k1', price: 1.00, name: 'PVC conduit pipe 20mm', spec: '3m length', category: 'conduit', art: 'conduit' },
  { id: 'k2', price: 1.00, name: 'PVC conduit pipe 25mm', spec: '3m length', category: 'conduit', art: 'conduit' },
  { id: 'k3', price: 1.00, name: 'Flexible conduit 20mm', spec: 'Per metre', category: 'conduit', art: 'flex' },
  { id: 'k4', price: 1.00, name: 'Conduit bend 20mm', spec: 'Pack of 10', category: 'conduit', art: 'bend' },
  { id: 'k5', price: 1.00, name: 'Conduit coupler 20mm', spec: 'Pack of 10', category: 'conduit', art: 'bend' },
  { id: 'k6', price: 1.00, name: 'Junction box 20mm', spec: '4-way circular', category: 'conduit', art: 'jbox' },
  { id: 'k7', price: 1.00, name: 'Pattress box', spec: '1-gang flush / surface', category: 'conduit', art: 'box' },
  { id: 'k8', price: 1.00, name: 'Mini trunking 25×16', spec: '2m length · with lid', category: 'conduit', art: 'conduit' },
  { id: 'k9', price: 1.00, name: 'Cable clips', spec: 'Pack of 100', category: 'conduit', art: 'clips' },
  { id: 'k10', price: 1.00, name: 'Insulation tape', spec: 'Assorted colours', category: 'conduit', art: 'tape' },
  { id: 'k11', price: 1.00, name: 'Cable ties', spec: 'Pack of 100 · 200mm', category: 'conduit', art: 'clips' },
  { id: 'k12', price: 1.00, name: 'Terminal connector strip', spec: '15A · 12-way', category: 'conduit', art: 'strip' },

  // ---- Tools & testers ----
  { id: 't1', price: 1.00, name: 'Tester screwdriver', spec: 'Mains voltage indicator', category: 'tools', art: 'tester' },
  { id: 't2', price: 1.00, name: 'Digital multimeter', spec: 'AC/DC volts, amps, continuity', category: 'tools', art: 'meter' },
  { id: 't3', price: 1.00, name: 'Wire stripper', spec: 'Adjustable', category: 'tools', art: 'pliers' },
  { id: 't4', price: 1.00, name: 'Combination pliers', spec: '8 inch · insulated', category: 'tools', art: 'pliers' },

  // ---- Appliances & power ----
  { id: 'a1', price: 1.00, name: 'Extension board 4-way', spec: 'With switch and 3m cord', category: 'appliances', art: 'ext' },
  { id: 'a2', price: 1.00, name: 'Ceiling fan 56"', spec: '3-blade with regulator', category: 'appliances', art: 'fan' },
  { id: 'a3', price: 1.00, name: 'Standing fan 16"', spec: 'Oscillating', category: 'appliances', art: 'fan' },
  { id: 'a4', price: 1.00, name: 'Split air conditioner 1.5HP', spec: 'Installation available', category: 'appliances', art: 'ac' },
  { id: 'a5', price: 1.00, name: 'Voltage stabilizer 2000VA', spec: 'Protects fridges and TVs', category: 'appliances', art: 'stab' },
  { id: 'a6', price: 1.00, name: 'Inverter 1.5kVA', spec: 'Backup power', category: 'appliances', art: 'stab' },
  { id: 'a7', price: 1.00, name: 'Electric kettle 1.7L', spec: 'Stainless', category: 'appliances', art: 'kettle' },
  { id: 'a8', price: 1.00, name: 'Pressing iron', spec: 'Dry iron · 1000W', category: 'appliances', art: 'iron' },
  { id: 'a9', price: 1.00, name: 'Instant water heater', spec: 'Shower · with isolator', category: 'appliances', art: 'heater' },
];
const PRODUCTS = PRODUCTS_LIST.map(x=>({id:x.id,n:x.name,s:x.spec,c:x.category,a:x.art,o:x.look,o2:x.label,p:Number(x.price)||0}));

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
