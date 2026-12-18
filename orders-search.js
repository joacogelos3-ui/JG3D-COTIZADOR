/* Search vocabulary from jg3dworks/catalog/catalog.js @ 753b7e3d2b644bf48e509a63bdf9a9f7f53ef338.
   Aliases describe existing products; they never add vehicle or ECU compatibility. */
((root)=>{
  'use strict';
  const SEARCH_TERMS = [
    // ventMount
    ["difusor saída de ar salida de aire rejilla de ventilación soporte de ventilación air vent pod air vent mount", [
      "vent-pod-audi-a3-s3-8l-1999-2003-fueltech-wideband-nano-pro-nano-v2",
      "gauge-air-vent-pod-52mm-audi-a3-s3-rs3-8v-2013-2020",
      "fueltech-wideband-nano-pro-air-vent-pod-vw-golf-mk7-mk7-5-gti-tsi",
      "fueltech-wideband-nano-pro-nano-v2-air-vent-pod-civic-eg-1992-1995",
      "suporte-manometro-52mm-difusor-de-ar-central-chevette-marajo-chevy-1983-1995",
      "fueltech-wideband-nano-pro-nano-v2-vent-pod-audi-a3-8v-2013-2016",
      "fueltech-ft300-ft350-ft400-ft450-ft500-ft500-lite-ft550-air-vent-mount-vw-gol-g1",
      "fueltech-wideband-nano-pro-nano-v2-air-vent-mount-chevrolet-chevette",
      "octtane-w4-o2-wideband-vent-pod-golf-mk3-gti-air-vent-mount-1991-1999",
      "fueltech-wideband-nano-pro-vent-pod-golf-mk3-gti-air-vent-mount-1991-1999",
      "octtane-w4-o2-wideband-vent-pod-vw-gol-g1-gol-quadrado-air-vent-mount",
      "fueltech-wideband-nano-wb-o2-vent-pod-vw-gol-g1-gol-quadrado",
      "fueltech-wideband-nano-pro-vent-pod-vw-gol-g1-compatible-with-wb-o2-nano-v2",
      "injepro-support-rectangular-air-diffuser-chevette-t3k-t4k-t5k-t3000-t4000-t5000",
      "suporte-injepro-t3000-t4000-t5000-ford-escort-mk5-ventilacao-central",
      "ventilation-bracket-vw-up-amarok-for-fueltech-wb-o2-nano-v2-and-nano-pro-ven",
      "suporte-fueltech-difusor-de-ar-retangular-chevette-ft450-ft550-ft-600-wide",
      "suporte-fueltech-difusor-de-ar-retangular-chevette-ft250-ft300-ft350-ft4",
      "vent-pod-wideband-octtane-w4-vw-golf-mk4-bora-volkswagen",
      "soporte-de-ventilacion-para-wideband-octtane-w4-vw-gol-g4-volkswagen",
      "soporte-de-ventilacion-vw-gol-g4-para-fueltech-wb-o2-nano-v2-y-nano-pro",
      "vent-grille-pod-for-fueltech-wb-o2-nano-v2-nano-pro-volkswagen-golf-mk5-200",
      "center-vent-grille-mount-for-wb-o2-nano-v2-nano-pro-audi-a4-s4-b8-b8-5-2008",
      "soporte-de-ventilacion-vw-gol-g3-g4-para-fueltech-wb02-wideband-air-vent-mount-joacogelos",
      "bmw-e34-1988-1995-center-vent-pod-for-fueltech-wb-o2-nano-v2-nano-pro-wideba-joacogelos-2",
      "bmw-e30-vent-pod-fueltech-wb-o2-nano-v2-nano-pro-wideband-mount",
      "pod-for-fueltech-wideband-nano-vw-golf-gti-mk3-jetta",
      "civic-ep3-vent-gauge-pod-ventilation-grill-air-vent-mount-civic-type-r",
      "gauge-pod-corsa-vent-52mm",
      "pod-for-fueltech-wideband-nano-vw-golf-gti-mk4-bora",
      "pod-gauge-central-vw-golf-mk4-bora-52mm-joacogelos",
    ]],
    // ventGrille
    ["grade de saída de ar rejilla de ventilación salida de aire air vent grille", [
      "subaru-impreza-gc8-gf8-center-a-c-air-vent-grille-66062fc530oe",
    ]],
    // console
    ["console central consola central center console", [
      "octtane-t1-t2-t3-center-console-mount-vw-gol-g3",
      "suporte-fueltech-ft470-console-central-vw-gol-g3-com-textura",
      "suporte-fueltech-ft300-ft350-ft400-ft500-ft500-lite-console-central-vw-gol-g3",
      "injepro-t3000-t4000-t5000-center-console-mount-vw-gol-g3-with-optional-micro-usb",
      "fueltech-ft450-ft550-center-console-mount-vw-gol-g3",
      "suporte-injepro-t3000-t4000-t5000-gol-g3-console-central-ecu-painel-racing",
      "fueltech-ft450-ft550-mount-vw-gol-g3-center-console-ecu-support-dashboard-racing",
    ]],
    // ashtray
    ["cinzeiro cenicero ashtray", [
      "fueltech-ft250-ft300-ft350-ft400-ft500-nano-nano-pro-ashtray-mount-vw-gol-g1",
      "ashtray-mount-vw-gol-g1-octtane-t1-g3-t1s-g3-t2-g2-t2s-g2-t3-t3s-t3sr",
      "support-for-injepro-t3000-t4000-t5000-ashtray-for-gol-g1-gl-gts-gti-1988-t",
      "wideband-compact-w4-o2-support-ashtray-mount-gol-g1-satellite-panel",
      "suporte-wideband-injepro-wb-mini-cinzeiro-chevette-tubarao-1973-a-1982",
      "suporte-fueltech-ft450-ft550-ft600-cinzeiro-gol-quadrado-wideband-nano-pro-n",
      "suporte-wideband-nano-wb-02-cinzeiro-gol-g1-painel-satelite",
      "suporte-wideband-nanopro-nano-wb02-cinzeiro-gol-g1-painel-satelite",
    ]],
    // dashboard
    ["painel tablero salpicadero dashboard dash panel", [
      "fueltech-ft450-ft550-nano-pro-nano-v2-wb-o2-dashboard-panel-jeep-cherokee-xj-1",
      "painel-octtane-t1-t2-t3-wideband-w4-chevette-1991-1994",
      "fueltech-ft450-ft550-nano-pro-dashboard-panel-vw-gol-g2-parati-saveiro",
      "painel-chevette-injepro-t3k-t4k-t5k-t3000-t4000-t5000-chevette-1991-1994",
      "painel-chevette-injepro-t3k-t4k-t5k-t3000-t4000-t5000-chevette-1991-1994-joacogelos",
      "painel-fueltech-ft450-ft550-wideband-nano-pro-nano-v2-chevette-1973-a-1993",
      "painel-fueltech-chevette-ft450-ft550-wideband-nano-pro-chevette-1991-1994",
      "fueltech-wideband-nano-button-mount-vw-gol-g3-1999-2005-dashboard-panel-suppor",
      "panel-de-instrumentos-chevette-1982-1993-fueltech-ft300-ft350-ft400-ft500-gear",
      "racing-car-mount-motec-c125-c127-c185-c187",
      "fueltech-ft450-550-600-bracket-bracket-wideband-wb-o2-nano-dash-bracket-joacogelos",
      "fueltech-ft450-550-600-bracket-bracket-wideband-nano-pro-dash-bracket",
      "articulated-fueltech-450-550-600-support-dash-bracket-adjustable-bottom-moun",
    ]],
    // dashButton
    ["botão painel botón tablero dashboard button", [
      "fueltech-wideband-nano-button-mount-vw-gol-g3-1999-2005-dashboard-panel-suppor",
    ]],
    // adjustable
    ["suporte articulado regulável ajustável soporte articulado regulable ajustable articulable adjustable articulated mount", [
      "injepro-t5k-wide-t4k-wide-t20k-universal-adjustable-mount-with-sun-visor",
      "universal-adjustable-fueltech-ecu-wideband-mount-ft300-ft350-ft400-ft450-ft500-f",
      "universal-adjustable-octtane-w4-wideband-mount-with-sun-visor",
      "universal-adjustable-fueltech-wideband-nano-pro-wb-o2-mount-with-sun-visor",
      "articulated-mount-for-fueltech-8-button-racing-switch-panel-emergency-stop-but",
      "soporte-articulable-racetec-r1000-r750-wideband-con-para-sol",
      "adjustable-mount-with-sunshade-for-fueltech-ft200-ft250-ft300-ft350",
      "adjustable-mount-for-injepro-t3000-t4000-t5000-wideband-mini-race-car-ecu-ho",
      "articulated-gopro-mount-for-38mm-1-5-roll-cage-racing-track-use",
      "articulated-mount-for-ecu-master-adu-7-7-inch-display-joacogelos",
      "racing-car-mount-motec-c125-c127-c185-c187",
      "fueltech-ft450-550-600-bracket-bracket-wideband-wb-o2-nano-dash-bracket-joacogelos",
      "support-for-wideband-fueltech-nano-wb-02",
      "articulated-fueltech-450-550-600-support-dash-bracket-adjustable-bottom-moun",
    ]],
    // visor
    ["visor solar para-sol parasol sun visor sunshade", [
      "injepro-t5k-wide-t4k-wide-t20k-universal-adjustable-mount-with-sun-visor",
      "universal-adjustable-octtane-w4-wideband-mount-with-sun-visor",
      "universal-adjustable-fueltech-wideband-nano-pro-wb-o2-mount-with-sun-visor",
      "soporte-articulable-racetec-r1000-r750-wideband-con-para-sol",
      "adjustable-mount-with-sunshade-for-fueltech-ft200-ft250-ft300-ft350",
    ]],
    // connectorCover
    ["capa do conector cubierta del conector backshell connector cover connector boot", [
      "fueltech-ft470-split-connector-backshell-amp-superseal-1-0-44-pin-1376886-1",
      "amp-superseal-1-0-26-34-pin-split-backshell-kit-straight-45-90-degree-connector",
      "sicma-delphi-24-pin-split-backshell-kit-ecumaster-emu-black-straight-45-degree",
      "molex-mx120g-backshell-connector-cover-fueltech-nano-pro-wb-o2",
      "superseal-1-0-26-and-34-pin-connector-backshell-boot-wire-protection-cover",
    ]],
    // pin44
    ["44 vias 44 pinos 44 pines 44 pin", [
      "fueltech-ft470-split-connector-backshell-amp-superseal-1-0-44-pin-1376886-1",
    ]],
    // pin24
    ["24 vias 24 pinos 24 pines 24 pin", [
      "sicma-delphi-24-pin-split-backshell-kit-ecumaster-emu-black-straight-45-degree",
    ]],
    // pin26and34
    ["26 vias 34 vias 26 pinos 34 pinos 26 pines 34 pines", [
      "gabarito-montagem-chicote-fueltech-ft450-ft550-ft600-superseal-26-34-vias",
      "amp-superseal-1-0-26-34-pin-split-backshell-kit-straight-45-90-degree-connector",
      "superseal-1-0-26-and-34-pin-connector-backshell-boot-wire-protection-cover",
    ]],
    // gauge
    ["manômetro manómetro gauge", [
      "gauge-air-vent-pod-52mm-audi-a3-s3-rs3-8v-2013-2020",
      "suporte-manometro-52mm-difusor-de-ar-central-chevette-marajo-chevy-1983-1995",
      "suporte-2-manometros-52mm-wideband-nano-pro-nano-v2-fueltech-console-gol-g1-qu",
      "suporte-2-manometros-52mm-wideband-nano-fueltech-console-gol-g1-quadrado",
      "civic-ep3-vent-gauge-pod-ventilation-grill-air-vent-mount-civic-type-r",
      "gauge-pod-corsa-vent-52mm",
      "pod-gauge-central-vw-golf-mk4-bora-52mm-joacogelos",
    ]],
    // clock
    ["relógio reloj clock", [
      "fueltech-wideband-nano-wb-o2-mount-bmw-e36-clock-storage-compartment",
      "fueltech-wideband-nano-pro-nano-v2-mount-bmw-e36-clock-storage-compartment",
    ]],
    // steeringColumn
    ["coluna de direção columna de dirección steering column", [
      "steering-column-mount-for-motec-c125-5-inch-display",
    ]],
    // cage
    ["gaiola antivuelco roll cage", [
      "soporte-de-volante-para-autos-de-competicion-para-canos-de-38-mm-1-5-y-44-m",
      "articulated-gopro-mount-for-38mm-1-5-roll-cage-racing-track-use",
    ]],
    // doubleDIN
    ["duplo din doble din double din", [
      "soporte-doble-din-para-fueltech-volkswagen-gol-g3-ft450-ft550",
      "double-din-mount-for-fueltech-ft450-400-550-nissan-300zx",
    ]],
    // wiring
    ["chicote ramal mazo de cables wiring harness", [
      "gabarito-montagem-chicote-fueltech-ft450-ft550-ft600-superseal-26-34-vias",
    ]],
    // supports
    ["suporte soportes soporte mount bracket", [
      "suporte-fueltech-ft470-console-central-vw-gol-g3-com-textura",
      "injepro-t3000-t4000-t5000-center-console-mount-vw-gol-g3-with-optional-micro-usb",
      "suporte-injepro-t3000-t4000-t5000-gol-g3-console-central-ecu-painel-racing",
      "fueltech-wideband-nano-button-mount-vw-gol-g3-1999-2005-dashboard-panel-suppor",
      "wideband-compact-w4-o2-support-ashtray-mount-gol-g1-satellite-panel",
      "suporte-wideband-nano-wb-02-cinzeiro-gol-g1-painel-satelite",
      "suporte-wideband-nanopro-nano-wb02-cinzeiro-gol-g1-painel-satelite",
      "soporte-de-techo-para-la-antena-starlink-mini-mastil-integrado-uso-exterior",
      "adaptador-starlink-mini-para-cano-directv-soporte-para-starlink-mini",
      "angle-grinder-125mm-holder-for-wall",
      "montaje-de-accesorios-para-hidrolavadoras-karcher-k2-k3",
      "soporte-baterias-milwaukee-m18",
      "soporte-para-herramientas-makita-12v-cxt",
      "makita-18v-holder",
      "soporte-de-bateria-makita-12v",
    ]],
    // widebandMini
    ["wb mini wideband mini sonda de banda ancha mini", [
      "suporte-wideband-injepro-wb-mini-cinzeiro-chevette-tubarao-1973-a-1982",
      "suporte-injepro-t20k-wideband-mini-com-display",
      "soporte-universal-para-injepro-t3000-t4000-t5000-wideband-mini",
      "wideband-mini-injepro-mount-compact-racing-bracket-for-custom-installs-joacogelos",
      "adjustable-mount-for-injepro-t3000-t4000-t5000-wideband-mini-race-car-ecu-ho",
    ]],
    // noWideband
    ["sem wideband sin wideband without wideband", [
      "painel-chevette-injepro-t3k-t4k-t5k-t3000-t4000-t5000-chevette-1991-1994",
    ]],
    // withWideband
    ["com wideband con wideband with wideband", [
      "painel-chevette-injepro-t3k-t4k-t5k-t3000-t4000-t5000-chevette-1991-1994-joacogelos",
    ]],
    // actuatorGear
    ["engrenagem atuador engranaje actuador actuator gear blend door gear", [
      "grand-cherokee-blend-door-actuator-gear-68214880aa",
      "gear-remplacement-for-heater-air-door-actuator-acdelco-15-74122",
      "ford-mustang-fiesta-a-c-blend-door-actuator-gear-replacement-6r33-19e616-ba",
      "engranaje-del-actuador-de-ventilacion-971542e200-para-kia-sportage-y-hyundai-tuc-joacogelos",
      "engranaje-actuador-aire-acondicionado-ford-fiesta-joacogelos",
    ]],
    // climateActuator
    ["atuador climatização atuador ar condicionado actuador climatizador climate control actuator", [
      "grand-cherokee-blend-door-actuator-gear-68214880aa",
      "gear-remplacement-for-heater-air-door-actuator-acdelco-15-74122",
      "ford-mustang-fiesta-a-c-blend-door-actuator-gear-replacement-6r33-19e616-ba",
      "engranaje-del-actuador-de-ventilacion-971542e200-para-kia-sportage-y-hyundai-tuc-joacogelos",
      "engranaje-actuador-aire-acondicionado-ford-fiesta-joacogelos",
      "citroen-c4-peugeot-307-ds-actuador-climatizador5e2222700-5e2222300-5e2222400",
    ]],
    // gear
    ["engrenagem engranaje gear", [
      "seadoo-tooth-supercharger-gear-wrench-529036025",
      "engranaje-para-hidrolavadora-karcher-k2-5-352-093",
    ]],
    // radioTrim
    ["moldura rádio marco radio radio trim", [
      "soporte-wideband-fueltech-wb-02-nano-para-moldura-radio-volkswagen-gol-g2",
    ]],
    // sideMirror
    ["retrovisor espejo lateral side mirror", [
      "citroen-c4-picasso-side-wing-mirror-inner-tube-bdp1010",
    ]],
    // supportFixed
    ["suporte fixo soporte fijo fixed mount", [
      "suporte-para-wideband-w4-octtane-montagem-fixa-joacogelos",
    ]],
    // toolsHolder
    ["suporte para ferramentas soporte para herramientas tool holder", [
      "soporte-para-herramientas-makita-12v-cxt",
      "makita-18v-holder",
    ]],
    // batteryHolder
    ["suporte bateria suporte pilhas portabatería portapilas battery holder", [
      "milwaukee-m12-battery-holder-joacogelos",
      "soporte-baterias-milwaukee-m18",
      "dewalt-battery-holder-joacogelos",
      "soporte-de-bateria-makita-12v",
    ]],
    // pressureWasher
    ["lavadora lavadora de alta pressão hidrolavadora pressure washer", [
      "karcher-outlet-elbow-part-4-063-914-0",
      "karcher-trigger-c-clip-50371850",
      "montaje-de-accesorios-para-hidrolavadoras-karcher-k2-k3",
      "engranaje-para-hidrolavadora-karcher-k2-5-352-093",
    ]],
    // storageBox
    ["caixa armazenamento caja almacenamiento storage box", [
      "rugged-box-storage",
      "ultra-resistant-screwless-box-storage",
    ]],
    // waterPumpImpeller
    ["rotor bomba água impulsor bomba agua water pump impeller", [
      "seadoo-impeller-impulsor-water-pump-420922801",
    ]],
    // gearShiftCap
    ["tampa alavanca câmbio tapa palanca cambios shifter cap", [
      "johnson-evinrude-323797-0323797-control-box-shift-throttle-lever-cover-1979-81",
    ]],
    // antiImpactThermos
    ["protetor base garrafa térmica protector base termo thermos base protector", [
      "protector-para-la-base-de-termo-stanley-1-4l",
    ]],
    // componentForHinge
    ["dobradiça caja herramientas toolbox hinge caixa ferramentas", [
      "universal-hinges-for-tool-boxes-repair-your-toolbox",
    ]],
    // acElbow
    ["cotovelo codo elbow", [
      "karcher-outlet-elbow-part-4-063-914-0",
    ]],
    // trigger
    ["gatilho gatillo trigger", [
      "karcher-trigger-c-clip-50371850",
    ]],
    // keychain
    ["chaveiro llavero keychain", [
      "keychain-for-johnson-evinrude-outboard-motors-nautical-accessory",
    ]],
    // canards
    ["para-choque paragolpes front bumper", [
      "canards-side-grill-abarth-500-595-front-bumper-prerestyling-restyling-air-vent-o",
    ]],
    // angleGrinder
    ["esmerilhadeira amoladora angle grinder suporte parede wall mount", [
      "angle-grinder-125mm-holder-for-wall",
    ]],
    // roof
    ["teto techo roof", [
      "soporte-de-techo-para-la-antena-starlink-mini-mastil-integrado-uso-exterior",
    ]],
    // tube
    ["tubo caño pipe", [
      "adaptador-starlink-mini-para-cano-directv-soporte-para-starlink-mini",
    ]],
    // sprocketCover
    ["tampa pinhão cubre piñón sprocket cover", [
      "yamaha-yz-150-cubre-pinon",
    ]],
    // supplyCase
    ["caixa fonte bancada caja fuente laboratorio bench power supply case", [
      "caja-para-fuente-de-alimentacion-de-laboratorio-dps3003-o-dps3005-usb-c",
    ]],
    // gearbox
    ["caixa engrenagem caja engranaje gearbox", [
      "caja-velocidad-makita-hp457d-pieza-de-remplazo",
    ]],
    // pushbuttons
    ["botões botão emergência botones botón emergencia emergency buttons", [
      "articulated-mount-for-fueltech-8-button-racing-switch-panel-emergency-stop-but",
    ]],
    // wb02Legacy
    ["nano antigo nano antiguo nano viejo old nano", [
      "fueltech-wideband-nano-wb-o2-mount-bmw-e36-clock-storage-compartment",
      "fueltech-wideband-nano-wb-o2-vent-pod-vw-gol-g1-gol-quadrado",
      "suporte-wideband-nano-wb-o2-fueltech-console-gol-g1-quadrado",
      "suporte-fueltech-wideband-wb-02-nano-chevette-1982-1993",
      "suporte-wideband-nano-wb-02-cinzeiro-gol-g1-painel-satelite",
      "suporte-wideband-nanopro-nano-wb02-cinzeiro-gol-g1-painel-satelite",
      "soporte-de-ventilacion-vw-gol-g3-g4-para-fueltech-wb02-wideband-air-vent-mount-joacogelos",
      "bracket-fueltech-ft-250-350-400-500-bracket-wideband-wb-o2-nano",
      "fueltech-ft-250-350-400-500-bracket-bracket-wideband-wb-o2-nano",
      "support-for-wideband-fueltech-nano-wb-02",
    ]],
    // withVisor
    ["com visor con visor with visor", ["injepro-t5k-wide-t4k-wide-t20k-universal-adjustable-mount-with-sun-visor", "universal-adjustable-octtane-w4-wideband-mount-with-sun-visor", "universal-adjustable-fueltech-wideband-nano-pro-wb-o2-mount-with-sun-visor", "soporte-articulable-racetec-r1000-r750-wideband-con-para-sol", "adjustable-mount-with-sunshade-for-fueltech-ft200-ft250-ft300-ft350"]],
    // golQuadrado
    ["gol g1 gol quadrado", ["suporte-2-manometros-52mm-wideband-nano-pro-nano-v2-fueltech-console-gol-g1-qu", "octtane-w4-o2-wideband-vent-pod-vw-gol-g1-gol-quadrado-air-vent-mount", "fueltech-wideband-nano-wb-o2-vent-pod-vw-gol-g1-gol-quadrado", "fueltech-wideband-nano-pro-vent-pod-vw-gol-g1-compatible-with-wb-o2-nano-v2", "suporte-wideband-nano-wb-o2-fueltech-console-gol-g1-quadrado", "suporte-wideband-nano-pro-fueltech-console-gol-g1-quadrado", "suporte-2-manometros-52mm-wideband-nano-fueltech-console-gol-g1-quadrado", "fueltech-ft250-ft300-ft350-ft400-ft500-nano-nano-pro-ashtray-mount-vw-gol-g1", "suporte-fueltech-ft450-ft550-ft600-cinzeiro-gol-quadrado-wideband-nano-pro-n"]],
    // oldModel
    ["modelo antigo modelo antiguo modelo viejo modelo anterior old model", ["mount-for-ecu-master-emu-black-stl-file-for-3d-printing"]],
    // knownFTModels
    ["ft450 ft550 ft600", ["articulated-fueltech-450-550-600-support-dash-bracket-adjustable-bottom-moun"]],
    // knownFT450550
    ["ft450 ft550", ["support-fueltech-450-550-600"]],
    // reinforcedBox
    ["reforçada robusta reforzada rugged reinforced", ["rugged-box-storage"]],
    // noScrews
    ["sem parafusos sin tornillos screwless without screws", ["ultra-resistant-screwless-box-storage"]],
    // pressureWasherAccessories
    ["acessórios accesorios accessories", ["montaje-de-accesorios-para-hidrolavadoras-karcher-k2-k3"]],
    // Terms confirmed on the W4 and pool-parts listings.
    ["octtane", ["wideband-compact-w4-o2-support-ashtray-mount-gol-g1-satellite-panel"]],
    ["horquilha piscina limpa-fundo horqueta pileta limpiafondo pool vacuum fork", ["repuesto-de-mango-horqueta-para-piletas-vulcano"]],
    // Exact kit with separate wideband bracket for both Nano generations.
    ["nano pro nano v2 wb-o2 wb-02 wb o2 wbo2 nano antigo nano viejo old nano visor solar parasol sun visor", ["universal-adjustable-fueltech-ecu-wideband-mount-ft300-ft350-ft400-ft450-ft500-f"]],
    ["coluna de direção columna de dirección steering column",["octtane-w4-wideband-universal-steering-column-mount","fueltech-nano-pro-nano-v2-wb-o2-universal-steering-column-wideband-mount"]],
    ["console central consola central center console",["mount-vw-gol-g3-center-console-fueltech-ft300-ft350-ft400-ft500-ft500-lite-gear"]],
    ["gol bola painel de instrumentos tablero de instrumentos cuadro de instrumentos instrument cluster",["injepro-t3k-t4k-t5k-dashboard-instrument-panel-vw-gol-g2-parati-saveiro"]],
    ["nano antigo nano antiguo nano viejo old nano",["fueltech-nano-pro-nano-v2-wb-o2-universal-steering-column-wideband-mount"]],
  ];

  SEARCH_TERMS.push(['painel tablero salpicadero dashboard dash panel gol bola',[
    'injepro-t3k-t4k-t5k-dashboard-instrument-panel-vw-gol-g2-parati-saveiro'
  ]]);
  // Exact radio-slot term and equipment aliases for the verified designs.
  SEARCH_TERMS.push(
    ["moldura rádio estéreo stereo console central consola central center console", ["fueltech-wideband-nano-pro-nano-v2-1-din-radio-mount-civic-eg-1992-1995"]],
    ["ft400 ft450 ft550", ["double-din-mount-for-fueltech-ft450-400-550-nissan-300zx"]]
  );
  const byId=new Map();
  for(const [terms,ids] of SEARCH_TERMS)for(const id of ids)byId.set(id,(byId.get(id)||'')+' '+terms);
  const categoryTerms={
    'SOPORTES':'soporte soportes suporte suportes mount mounts bracket brackets',
    'PANELES · CONSOLAS':'paneles paineis panels consolas consoles',
    'CONECTORES':'conector conectores connector connectors',
    'REPUESTOS':'repuesto repuestos recambio reposicao spare replacement',
    'TALLER · HOGAR':'taller oficina hogar casa workshop home',
    'HERRAMIENTAS':'herramientas ferramentas tools'
  };
  const linkWords=new Set(['de','do','da','del','dos','das','para','for','the','el','la','los','las','a','o','e','y','and']);
  const strictWords=new Set(['gol','golf','nano','nanopro','nanov2']);
  function normalize(value){
    return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
      .replace(/\bvolkswagen\b/g,'vw')
      .replace(/\bwide[\s-]+band\b/g,'wideband')
      .replace(/\b([12])[\s-]*din\b/g, "$1din")
    .replace(/\b(?:(?:single|simples?)[\s-]+din|din[\s-]+simples?)\b/g, "1din")
    .replace(/\b(?:(?:double|doble|duplo)[\s-]+din|din[\s-]+(?:double|doble|duplo))\b/g, "2din")
      .replace(/\bft[\s-]*(\d{3})\b/g,'ft$1')
      .replace(/\bt[\s-]*(\d{1,4})[\s-]*k\b/g,'t$1k')
      .replace(/\badu[\s-]*([57])\b/g,'adu$1')
      .replace(/\bnano[\s-]*pro\b/g,'nanopro')
      .replace(/\bnano[\s-]*v[\s-]*2\b/g,'nanov2')
      .replace(/\bwb[\s-]*[o0]2\b/g,'wb02')
      .replace(/\b(\d+)[\s-]*mm\b/g,'$1mm')
      .replace(/\b(g|mk)[\s-]+(\d+)\b/g,'$1$2')
      .replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
  }
  const words=text=>new Set(normalize(text).split(' ').filter(Boolean));
  function createIndex(products){
    return products.map((product,position)=>{
      const primary=normalize([product.name,product.id,product.brand,product.vehicle,product.category].filter(Boolean).join(' '));
      const extra=[byId.get(product.id)||'',categoryTerms[product.category]||''];
      if(/\b[12]din\b/.test(primary))extra.push('din');
      // Word translations for newly published products, based only on their own names.
      if(/\b(panel|painel|dashboard|salpicadero)\b/.test(primary))extra.push('painel paineis panel paneles tablero tableros dashboard salpicadero');
      if(/\b(console|consola)\b/.test(primary))extra.push('console consola consolas');
      if(/\b(vent|ventilation|ventilacion|ventilacao|difusor|rejilla)\b/.test(primary))extra.push('difusor difusores saida de ar salida de aire rejilla ventilacion air vent pod');
      if(/\b(gauge|manometro)\b/.test(primary))extra.push('manometro manometros gauge gauges reloj medidor');
      if(/\b(adjustable|articulated|articulado|articulable|ajustavel|ajustable)\b/.test(primary))extra.push('articulado articulable ajustable ajustavel regulable regulavel adjustable articulated');
      if(/\b(visor|sunshade|parasol)\b/.test(primary))extra.push('visera visor parasol sunshade');
      if(/\b(nanopro|nanov2)\b/.test(primary))extra.push('nano');
      return {product,position,primary,primaryWords:words(primary),aliasWords:words(extra.join(' '))};
    });
  }
  function matchScore(entry,term){
    if(entry.primaryWords.has(term))return 10;
    if(entry.aliasWords.has(term))return 5;
    if(/^\d{3}$/.test(term)&&(entry.primaryWords.has('ft'+term)||entry.aliasWords.has('ft'+term)))return 6;
    if(/^\d{2}$/.test(term)&&(entry.primaryWords.has(term+'mm')||entry.aliasWords.has(term+'mm')))return 6;
    // Prefixes help while typing words, but never blur model numbers or Gol/Golf.
    if(term.length>=4&&!/\d/.test(term)&&!strictWords.has(term)){
      if([...entry.primaryWords].some(word=>word.startsWith(term)))return 3;
      if([...entry.aliasWords].some(word=>word.startsWith(term)))return 1;
    }
    return 0;
  }
  function search(index,query){
    const raw=String(query??'').trim(),lower=raw.toLowerCase();
    const exact=index.find(entry=>entry.product.id.toLowerCase()===lower);
    if(exact)return [exact.product];
    if(/^https?:\/\//i.test(raw)){
      try{
        const url=new URL(raw);if(url.hostname.replace(/^www\./,'')!=='cults3d.com')return [];
        const id=decodeURIComponent(url.pathname.split('/').filter(Boolean).at(-1)||'');
        return index.filter(entry=>entry.product.id===id).map(entry=>entry.product);
      }catch{return [];}
    }
    const phrase=normalize(raw),terms=[...new Set(phrase.split(' ').filter(term=>term&&!linkWords.has(term)))];
    if(!terms.length)return index.map(entry=>entry.product);
    return index.map(entry=>{
      const scores=terms.map(term=>matchScore(entry,term));
      return {entry,score:scores.every(score=>score>0)?scores.reduce((sum,score)=>sum+score,0)+((' '+entry.primary+' ').includes(' '+phrase+' ')?20:0):0};
    }).filter(result=>result.score>0).sort((a,b)=>b.score-a.score||a.entry.position-b.entry.position).map(result=>result.entry.product);
  }
  root.JG3DOrderSearch={normalize,createIndex,search};
})(typeof window==='undefined'?globalThis:window);

