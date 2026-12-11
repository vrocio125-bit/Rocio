/* KAMA · datos compartidos de las demos (demo.html y demo-crear.html) */
(function(){
  // Precios base en USD; se convierten según la moneda elegida.
  var TIPOS = {
    panaderia:{label:"Panadería",emoji:"🍞",prod:[
      ["Pan de masa madre",4.5,"800 g"],["Croissants x 6",5,"Recién horneados"],["Torta de chocolate",22,"8 porciones"],
      ["Combo desayuno",9.9,"Café + 2 facturas"],["Budín de limón",8,"500 g"],["Galletas de manteca",6,"x 12"]]},
    pasteleria:{label:"Pastelería",emoji:"🍰",prod:[
      ["Torta de chocolate",24,"8 porciones"],["Cheesecake de frutos rojos",26,"8 porciones"],["Caja de macarons",18,"x 12"],
      ["Tarta de frutas",20,"6 porciones"],["Cookies x 6",9,"Con chips de chocolate"],["Brownie",4,"Porción"]]},
    cafeteria:{label:"Cafetería",emoji:"☕",prod:[
      ["Café con leche",3.5,"Grande"],["Tostado de jamón y queso",6.5,"Pan de miga"],["Croissant",3,"De manteca"],
      ["Licuado de frutas",5,"500 ml"],["Combo desayuno",8.9,"Café + tostadas"],["Porción de torta",4.5,"Del día"]]},
    pizzeria:{label:"Pizzería",emoji:"🍕",prod:[
      ["Pizza muzzarella",12,"8 porciones"],["Pizza napolitana",14,"8 porciones"],["Pizza especial",16,"Jamón, morrones y aceitunas"],
      ["Empanadas x 6",10,"Carne o jamón y queso"],["Fainá",4,"4 porciones"],["Bebida 1,5 L",3.5,"Línea Coca-Cola"]]},
    hamburgueseria:{label:"Hamburguesería",emoji:"🍔",prod:[
      ["Hamburguesa clásica",9,"Con papas"],["Doble cheddar",12,"Con papas"],["Hamburguesa veggie",10,"Con papas"],
      ["Papas con cheddar",6,"Para compartir"],["Combo para 2",22,"2 hamburguesas + papas + bebidas"],["Bebida",2.5,"Lata"]]},
    viandas:{label:"Comida casera / viandas",emoji:"🍱",prod:[
      ["Menú del día",8.5,"Principal + postre"],["Milanesa con puré",9,"Porción abundante"],["Pastas caseras",8,"Salsa a elección"],
      ["Ensalada completa",7,"Con pollo grillado"],["Pack semanal x 5",39,"5 viandas"],["Postre casero",3.5,"Del día"]]},
    heladeria:{label:"Heladería",emoji:"🍦",prod:[
      ["Helado 1/4 kg",6,"Hasta 3 gustos"],["Helado 1/2 kg",10,"Hasta 4 gustos"],["Helado 1 kg",18,"Hasta 4 gustos"],
      ["Cucurucho",3.5,"2 gustos"],["Paleta helada",2.5,"Frutal"],["Postre helado",12,"6 porciones"]]},
    restaurante:{label:"Restaurante",emoji:"🍽️",prod:[
      ["Empanadas x 3",7,"Entrada"],["Bife con papas",18,"Para 1"],["Pasta del día",12,"Salsa a elección"],
      ["Ensalada de la casa",9,"Para 1"],["Postre del día",6,"Casero"],["Vino tinto",16,"Botella"]]}
  };
  var MONEDAS = {
    USD:{label:"USD · Dólar",loc:"en-US",mult:1,dec:2,vos:false},
    EUR:{label:"EUR · Euro",loc:"es-ES",mult:1,dec:2,vos:false},
    MXN:{label:"MXN · Peso mexicano",loc:"es-MX",mult:18,dec:0,vos:false},
    ARS:{label:"ARS · Peso argentino",loc:"es-AR",mult:1700,dec:0,vos:true},
    UYU:{label:"UYU · Peso uruguayo",loc:"es-UY",mult:40,dec:0,vos:true},
    CLP:{label:"CLP · Peso chileno",loc:"es-CL",mult:950,dec:0,vos:false},
    COP:{label:"COP · Peso colombiano",loc:"es-CO",mult:4000,dec:0,vos:false}
  };
  var EMOJI = [["pizza","🍕"],["fain","🍕"],["empanad","🥟"],["hamburg","🍔"],["burger","🍔"],["papas","🍟"],["helad","🍨"],
    ["cucurucho","🍦"],["paleta","🍡"],["croissant","🥐"],["medialuna","🥐"],["factura","🥐"],["pan ","🍞"],["pan de","🍞"],
    ["torta","🍰"],["tarta","🥧"],["cheesecake","🍰"],["pastel","🍰"],["brownie","🍫"],["chocolate","🍫"],["budín","🍰"],
    ["macaron","🍬"],["galleta","🍪"],["cookie","🍪"],["alfajor","🍪"],["dona","🍩"],["café","☕"],["cafe","☕"],["licuado","🥤"],
    ["jugo","🥤"],["bebida","🥤"],["gaseosa","🥤"],["vino","🍷"],["cerveza","🍺"],["tostado","🥪"],["sándwich","🥪"],["sandwich","🥪"],
    ["ensalada","🥗"],["milanesa","🍗"],["pollo","🍗"],["bife","🥩"],["carne","🥩"],["pasta","🍝"],["ñoqui","🍝"],["taco","🌮"],
    ["sushi","🍣"],["postre","🍮"],["flan","🍮"],["menú","🍱"],["menu","🍱"],["vianda","🍱"],["pack","🍱"],["combo","🧺"],["desayuno","🧺"]];

  function round(v,m){var x=v*m.mult; if(m.dec) return Math.round(x*10)/10;
    var step=x>=10000?500:x>=1000?100:x>=100?10:5; return Math.max(step,Math.round(x/step)*step);}
  function defaults(tipo,moneda){var t=TIPOS[tipo]||TIPOS.panaderia,m=MONEDAS[moneda]||MONEDAS.USD;
    var es=moneda==="EUR"?function(x){return String(x).replace(/Torta/g,"Tarta").replace(/torta/g,"tarta").replace(/porciones/g,"raciones").replace(/Porción/g,"Ración")
      .replace(/facturas/g,"bollos").replace(/Tostado de jamón y queso/,"Tostada de jamón y queso").replace(/Pan de miga/,"Pan de molde").replace(/Licuado/,"Batido")
      .replace(/Papas/g,"Patatas").replace(/papas/g,"patatas").replace(/Milanesa con puré/,"Filete empanado con puré").replace(/Pizza muzzarella/,"Pizza margarita")
      .replace(/Fainá/,"Focaccia").replace(/Línea Coca-Cola/,"Refresco").replace(/Empanadas x 6/,"Empanadillas x 6");}:function(x){return x;};
    return t.prod.map(function(p){return {n:es(p[0]),pr:round(p[1],m),d:es(p[2])};});}
  function fmt(v,moneda){var m=MONEDAS[moneda]||MONEDAS.USD;
    try{return new Intl.NumberFormat(m.loc,{style:"currency",currency:moneda,minimumFractionDigits:m.dec,maximumFractionDigits:m.dec}).format(v);}
    catch(e){return moneda+" "+v;}}
  function emoji(name,tipo){var s=" "+String(name).toLowerCase()+" ";
    for(var i=0;i<EMOJI.length;i++){if(s.indexOf(EMOJI[i][0])>-1) return EMOJI[i][1];}
    return (TIPOS[tipo]||{}).emoji||"🍽️";}
  // productos <-> parámetro "p": nombre~precio~detalle|...
  function encode(list){return list.filter(function(p){return p.n&&String(p.n).trim();}).slice(0,8).map(function(p){
    return [p.n,p.pr,p.d||""].map(function(x){return String(x).replace(/[~|*]/g," ").trim();}).join("~");}).join("*");}
  function decode(s){if(!s) return null; var out=s.split(/[*|]/).slice(0,8).map(function(r){var f=r.split("~");
    return {n:(f[0]||"").slice(0,40),pr:Math.max(0,parseFloat(String(f[1]||"0").replace(",","."))||0),d:(f[2]||"").slice(0,50)};})
    .filter(function(p){return p.n;}); return out.length?out:null;}
  window.KAMA_DEMO={TIPOS:TIPOS,MONEDAS:MONEDAS,defaults:defaults,fmt:fmt,emoji:emoji,encode:encode,decode:decode};
})();
