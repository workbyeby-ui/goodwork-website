/**
 * Curated real photography from Unsplash (free tier, verified — not the
 * Unsplash+ paid tier). Each helper call passes exact crop dimensions via
 * Unsplash's own imgix-based resize API, so every slot gets an appropriately
 * sized asset. Swap any `id` for real company photography whenever it's
 * ready — nothing else in the page components needs to change.
 */

function unsplash(id: string, w: number, h: number) {
  return `https://images.unsplash.com/${id}?q=80&w=${w}&h=${h}&fit=crop&auto=format`;
}

// Underlying photo IDs, named by subject so reuse across slots stays legible.
const PHOTO = {
  warehouseInterior: "photo-1749244768351-2726dc23d26c",
  constructionGroupA: "photo-1653280693244-d72876d5e422",
  constructionGroupB: "photo-1653280662710-1cac52cde6d7",
  officeMeetingDiverse: "photo-1758691737543-09a1b2b715fa",
  teamTableDiverse: "photo-1758873269276-9518d0cb4a0b",
  advisorContractSigning: "photo-1758518731462-d091b0b4ed0d",
  passportDocuments: "photo-1654163600175-efc47ce20b29",
  polandStreetDay: "photo-1611168995179-58e8cda2ce50",
  warsawOldTownNight: "photo-1607427293702-036933bbf746",
  dubaiSkyline: "photo-1663768266259-d723cfbe969b",
  constructionHardHat: "photo-1587582423116-ec07293f0395",
  factoryMachinery: "photo-1745921204896-c2011440a4e2",
  truckHighway: "photo-1501700493788-fa1a4fc9fe62",
  tractorField: "photo-1654187084777-4bfc97840652",
  hotelLobby: "photo-1759038086403-c607d67bb245",
  openSuitcase: "photo-1673505705715-8deb093d39e8",
  manPortraitSmiling: "photo-1542803293-cde7da05c348",
  womanPortraitSmiling: "photo-1569925444984-9e2e5fc3d1fb",
  womanSmiling: "photo-1669689290695-7f0efe5d4c8e",
  womanCloseUpSmiling: "photo-1489507423881-4df2d5eb5d06",
  manPortraitOutdoor: "photo-1559057043-a4b97ba6d8f0",
  manOutdoorShallowFocus: "photo-1519164497992-65f6b58a2981",
} as const;

export const images = {
  heroHome: unsplash(PHOTO.constructionHardHat, 1600, 1400),

  sectorWarehouse: unsplash(PHOTO.warehouseInterior, 400, 400),
  sectorConstruction: unsplash(PHOTO.constructionGroupA, 400, 400),
  sectorManufacturing: unsplash(PHOTO.factoryMachinery, 400, 400),
  sectorHospitality: unsplash(PHOTO.hotelLobby, 400, 400),
  sectorDrivers: unsplash(PHOTO.truckHighway, 400, 400),
  sectorAgriculture: unsplash(PHOTO.tractorField, 400, 400),

  whoWorkers: unsplash(PHOTO.constructionGroupB, 900, 720),
  whoImmigration: unsplash(PHOTO.advisorContractSigning, 900, 720),

  svcDirect: unsplash(PHOTO.constructionGroupA, 900, 720),
  svcPlacement: unsplash(PHOTO.officeMeetingDiverse, 900, 720),

  officeDubai: unsplash(PHOTO.dubaiSkyline, 900, 640),
  officePoland: unsplash(PHOTO.warsawOldTownNight, 900, 640),

  gallery1: unsplash(PHOTO.polandStreetDay, 900, 780),
  gallery2: unsplash(PHOTO.warehouseInterior, 500, 380),
  gallery3: unsplash(PHOTO.constructionGroupB, 500, 380),
  gallery4: unsplash(PHOTO.tractorField, 500, 380),
  gallery5: unsplash(PHOTO.officeMeetingDiverse, 500, 380),
  gallery6: unsplash(PHOTO.truckHighway, 900, 380),
  gallery7: unsplash(PHOTO.openSuitcase, 900, 380),

  testimonial1: unsplash(PHOTO.manPortraitSmiling, 200, 200),
  testimonial2: unsplash(PHOTO.womanPortraitSmiling, 200, 200),
  testimonial3: unsplash(PHOTO.manPortraitOutdoor, 200, 200),

  guideDocuments: unsplash(PHOTO.passportDocuments, 700, 380),
  guideCost: unsplash(PHOTO.warsawOldTownNight, 700, 380),
  guideChecklist: unsplash(PHOTO.openSuitcase, 700, 380),

  // Partner logos deliberately aren't photos — see the PARTNER_SLOTS
  // placeholder blocks in page.tsx. Real company logos would imply
  // endorsements we can't claim without the actual employer agreements.

  svc1: unsplash(PHOTO.constructionGroupA, 900, 680),
  svc2: unsplash(PHOTO.officeMeetingDiverse, 900, 680),
  svc3: unsplash(PHOTO.passportDocuments, 1400, 840),
  sectorGallery1: unsplash(PHOTO.constructionGroupA, 900, 780),
  sectorGallery2: unsplash(PHOTO.factoryMachinery, 500, 380),
  sectorGallery3: unsplash(PHOTO.warehouseInterior, 500, 380),
  sectorGallery4: unsplash(PHOTO.tractorField, 500, 380),
  sectorGallery5: unsplash(PHOTO.truckHighway, 500, 380),

  aboutHero: unsplash(PHOTO.teamTableDiverse, 900, 840),
  aboutDubai: unsplash(PHOTO.dubaiSkyline, 700, 320),
  aboutPoland: unsplash(PHOTO.polandStreetDay, 700, 320),
  team1: unsplash(PHOTO.manOutdoorShallowFocus, 500, 440),
  team2: unsplash(PHOTO.womanCloseUpSmiling, 500, 440),
  team3: unsplash(PHOTO.womanSmiling, 500, 440),
  team4: unsplash(PHOTO.manPortraitSmiling, 500, 440),

  contactDubai: unsplash(PHOTO.dubaiSkyline, 500, 260),
  contactPoland: unsplash(PHOTO.polandStreetDay, 500, 260),
} as const;
