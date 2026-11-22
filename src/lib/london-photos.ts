import type { PhotoCredit } from "./bus-photos";
import image0 from "@/assets/london/sovereign-e200.jpg.asset.json";
import image1 from "@/assets/london/united-routemaster.jpg.asset.json";
import image2 from "@/assets/london/united-electric.jpg.asset.json";
import image3 from "@/assets/london/transport-mmc.jpg.asset.json";
import image4 from "@/assets/london/transport-electroliner.jpg.asset.json";
import image5 from "@/assets/london/general-routemaster.jpg.asset.json";
import image6 from "@/assets/london/general-mmc.jpg.asset.json";
import image7 from "@/assets/london/metroline-gemini.jpg.asset.json";
import image8 from "@/assets/london/metroline-routemaster.jpg.asset.json";
import image9 from "@/assets/london/metroline-e200.jpg.asset.json";
import image10 from "@/assets/london/arriva-routemaster.jpg.asset.json";
import image11 from "@/assets/london/goahead-electric.jpg.asset.json";
import image12 from "@/assets/london/goahead-e400ev.jpg.asset.json";
import image13 from "@/assets/london/goahead-routemaster.jpg.asset.json";
import image14 from "@/assets/london/stagecoach-mmc.jpg.asset.json";
import image15 from "@/assets/london/stagecoach-electric.jpg.asset.json";
import image16 from "@/assets/london/first-gemini.jpg.asset.json";
import image17 from "@/assets/london/first-mmc.jpg.asset.json";
import image18 from "@/assets/london/uno-operator.jpg.asset.json";

// Hosted real photographs; source pages retain the original attribution and historical context.
const photos: Record<string, PhotoCredit> = {
  "sovereign-e200": { url: image0.url, page: "https://commons.wikimedia.org/wiki/File:Au_Morandarte_Flickr_London_Sovereign_DE78_on_Route_582,_Northwood_Hills_(14865575135).jpg", author: "Au Morandarte from London, Middlesex, England", license: "CC BY-SA 2.0" },
  "united-routemaster": { url: image1.url, page: "https://commons.wikimedia.org/wiki/File:London_United_bus_LT174_(LTZ_1174),_route_10,_26_April_2014.jpg", author: "Au Morandarte from London, Middlesex, England", license: "CC BY-SA 2.0" },
  "united-electric": { url: image2.url, page: "https://commons.wikimedia.org/wiki/File:LJ18FKF_RATPDEV_London_United_BE37021_BYD_D8UR_ADL_Enviro200EV.jpg", author: "km30192002", license: "CC BY 2.0" },
  "transport-mmc": { url: image3.url, page: "https://commons.wikimedia.org/wiki/File:SK20BFU_Abellio_London_2051_ADL_Enviro400MMC.jpg", author: "km30192002", license: "CC BY 2.0" },
  "transport-electroliner": { url: image4.url, page: "https://commons.wikimedia.org/wiki/File:LV24EWS_Transport_UK_3080_Wright_StreetDeck_Electroliner_London_Transport_Museum.jpg", author: "km30192002", license: "CC BY 2.0" },
  "general-routemaster": { url: image5.url, page: "https://commons.wikimedia.org/wiki/File:London_General_buses_LT60_(LTZ_1060)_%26_E176_(SN61_BHJ,_route_11,_13_October_2013.jpg", author: "Au Morandarte from Chiswick/Romford, London, England", license: "CC BY-SA 2.0" },
  "general-mmc": { url: image6.url, page: "https://commons.wikimedia.org/wiki/File:Go-Ahead_London_Central_EH200_-_YY67_UZX.jpg", author: "Hullian OneEleven", license: "CC BY-SA 2.0" },
  "metroline-gemini": { url: image7.url, page: "https://commons.wikimedia.org/wiki/File:LK67ELV_Metroline_VWH2390_Volvo_B5LH_with_Wrightbus_Gemini_3_bodywork.jpg", author: "km30192002", license: "CC BY 2.0" },
  "metroline-routemaster": { url: image8.url, page: "https://commons.wikimedia.org/wiki/File:Metroline_LT559_on_Route_16,_Victoria_(22120123868).jpg", author: "Aubrey Morandarte from Coventry/London, United Kingdom", license: "CC BY 2.0" },
  "metroline-e200": { url: image9.url, page: "https://commons.wikimedia.org/wiki/File:Metroline_DE876_on_Route_324,_Queensbury_(23331958925).jpg", author: "Aubrey Morandarte from Coventry/London, United Kingdom", license: "CC BY 2.0" },
  "arriva-routemaster": { url: image10.url, page: "https://commons.wikimedia.org/wiki/File:LT_471_(LTZ_1471)_Arriva_London_New_Routemaster_(19522859218).jpg", author: "Martin49 from London, England", license: "CC BY 2.0" },
  "goahead-electric": { url: image11.url, page: "https://commons.wikimedia.org/wiki/File:2023_Alexander_Dennis_Enviro_200_EV.jpg", author: "Hugh Llewelyn", license: "CC BY-SA 2.0" },
  "goahead-e400ev": { url: image12.url, page: "https://commons.wikimedia.org/wiki/File:2023_Alexander_Dennis_Enviro_400_EV_City.jpg", author: "Hugh Llewelyn", license: "CC BY-SA 2.0" },
  "goahead-routemaster": { url: image13.url, page: "https://commons.wikimedia.org/wiki/File:Go-Ahead_London,_LTZ1439_on_Westminster_Bridge_(33330833953).jpg", author: "mattbuck (category)", license: "CC BY-SA 4.0" },
  "stagecoach-mmc": { url: image14.url, page: "https://commons.wikimedia.org/wiki/File:SN16OKF_Stagecoach_London_10324_ADL_Enviro400MMC.jpg", author: "km30192002", license: "CC BY 2.0" },
  "stagecoach-electric": { url: image15.url, page: "https://commons.wikimedia.org/wiki/File:LG71DRX_Stagecoach_London_14167_BYD_D8UR_ADL_Enviro400EV.jpg", author: "km30192002", license: "CC BY 2.0" },
  "first-gemini": { url: image16.url, page: "https://commons.wikimedia.org/wiki/File:First_Bus_London_-_VH45102_-_Route_E3.jpg", author: "Aubrey", license: "CC BY-SA 4.0" },
  "first-mmc": { url: image17.url, page: "https://commons.wikimedia.org/wiki/File:First_Bus_London_-_ADH45062_-_Route_E3.jpg", author: "Aubrey", license: "CC BY-SA 4.0" },
  "uno-operator": { url: image18.url, page: "https://commons.wikimedia.org/wiki/File:Uno_bus_206_(PN08_SVZ),_4_May_2013.jpg", author: "David McKay", license: "CC BY 2.0" },
};

export const londonOperatorPhotos: Record<string, PhotoCredit> = {
  "london-sovereign": photos["sovereign-e200"] as PhotoCredit,
  "london-united": photos["united-routemaster"] as PhotoCredit,
  "transport-uk-london": photos["transport-mmc"] as PhotoCredit,
  "london-general": photos["general-routemaster"] as PhotoCredit,
  "uno-london": photos["uno-operator"] as PhotoCredit,
  "first-london": photos["first-mmc"] as PhotoCredit,
  "metroline": photos["metroline-routemaster"] as PhotoCredit,
  "arriva-london": photos["arriva-routemaster"] as PhotoCredit,
  "go-ahead-london": photos["goahead-e400ev"] as PhotoCredit,
  "stagecoach-london": photos["stagecoach-mmc"] as PhotoCredit,
};

export const londonFleetPhotos: Record<string, PhotoCredit> = {
  "london-sovereign|ADL Enviro200": photos["sovereign-e200"] as PhotoCredit,
  "london-united|New Routemaster": photos["united-routemaster"] as PhotoCredit,
  "london-united|BYD / ADL Enviro200EV": photos["united-electric"] as PhotoCredit,
  "transport-uk-london|ADL Enviro400 MMC": photos["transport-mmc"] as PhotoCredit,
  "transport-uk-london|Wright StreetDeck Electroliner": photos["transport-electroliner"] as PhotoCredit,
  "london-general|New Routemaster": photos["general-routemaster"] as PhotoCredit,
  "go-ahead-london|ADL Enviro400 MMC": photos["general-mmc"] as PhotoCredit,
  "metroline|Volvo B5LH / Wright Gemini 3": photos["metroline-gemini"] as PhotoCredit,
  "metroline|New Routemaster": photos["metroline-routemaster"] as PhotoCredit,
  "metroline|ADL Enviro200": photos["metroline-e200"] as PhotoCredit,
  "arriva-london|New Routemaster": photos["arriva-routemaster"] as PhotoCredit,
  "go-ahead-london|BYD / ADL Enviro200EV": photos["goahead-electric"] as PhotoCredit,
  "go-ahead-london|ADL Enviro400EV": photos["goahead-e400ev"] as PhotoCredit,
  "go-ahead-london|New Routemaster": photos["goahead-routemaster"] as PhotoCredit,
  "stagecoach-london|ADL Enviro400 MMC": photos["stagecoach-mmc"] as PhotoCredit,
  "stagecoach-london|ADL Enviro400EV": photos["stagecoach-electric"] as PhotoCredit,
  "first-london|ADL Enviro400": photos["first-mmc"] as PhotoCredit,
};
