import type {
  Vehicle,
  Dealer,
  Bid,
  Contract,
  CarryPayment,
  PlatformStats,
  MrrDataPoint,
  Persona,
} from './types'

// ─── Platform Constants ───────────────────────────────────────────────────────
// Every visible number in the admin dashboard derives from these.

export const PLATFORM = {
  totalCarsOnLot: 2500,
  activeDealers: 210,
  CARRY_RATE_MONTHLY: 0.0175,       // 1.75% of winning bid per month
  avgWinningBid: 22000,
  avgHoldDays: 90,
  platformTakeRate: 0.025,           // 2.5% on sale
  momGrowthRate: 0.40,               // 40% MoM
} as const

// Avg monthly carry per car = $22,000 × 1.75% = $385
const avgMonthlyCarryPerCar = Math.round(PLATFORM.avgWinningBid * PLATFORM.CARRY_RATE_MONTHLY)

export const PLATFORM_STATS: PlatformStats = {
  totalCarsOnLot: PLATFORM.totalCarsOnLot,
  activeDealers: PLATFORM.activeDealers,
  monthlyCarryRevenue: PLATFORM.totalCarsOnLot * avgMonthlyCarryPerCar,              // ~962,500
  monthlyTransactionRevenue: Math.round(
    (PLATFORM.totalCarsOnLot / PLATFORM.avgHoldDays) * 30 *
    PLATFORM.avgWinningBid * PLATFORM.platformTakeRate
  ),                                                                                   // ~450,000
  totalMRR: 0,                       // computed below
  gmvUnderManagement: PLATFORM.totalCarsOnLot * PLATFORM.avgWinningBid,              // 55,000,000
  avgWinningBid: PLATFORM.avgWinningBid,
  avgHoldDays: PLATFORM.avgHoldDays,
  carsSoldPerMonth: Math.round((PLATFORM.totalCarsOnLot / PLATFORM.avgHoldDays) * 30), // 833
  monthlyTransactionVolume: Math.round(
    (PLATFORM.totalCarsOnLot / PLATFORM.avgHoldDays) * 30 * PLATFORM.avgWinningBid
  ),
  platformTakeRate: PLATFORM.platformTakeRate,
  carryRateMonthly: PLATFORM.CARRY_RATE_MONTHLY,
  momGrowthRate: PLATFORM.momGrowthRate,
}
PLATFORM_STATS.totalMRR =
  PLATFORM_STATS.monthlyCarryRevenue + PLATFORM_STATS.monthlyTransactionRevenue   // ~1,412,500

// ─── MRR History (12 months, 40% MoM growth backwards) ───────────────────────

function buildMrrHistory(): MrrDataPoint[] {
  const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr']
  const currentTotal = PLATFORM_STATS.totalMRR
  const growthRate = 1 + PLATFORM.momGrowthRate
  const points: MrrDataPoint[] = []

  for (let i = 11; i >= 0; i--) {
    const total = Math.round(currentTotal / Math.pow(growthRate, i))
    const carryShare = 0.68
    const carry = Math.round(total * carryShare)
    const txn = total - carry
    points.push({ month: months[11 - i], carryRevenue: carry, transactionRevenue: txn, total })
  }
  return points
}

export const MRR_HISTORY: MrrDataPoint[] = buildMrrHistory()

// ─── Helpers ──────────────────────────────────────────────────────────────────

function daysAgo(n: number) {
  return new Date(Date.now() - n * 24 * 3600 * 1000).toISOString().split('T')[0]
}
function addDays(dateStr: string, n: number) {
  const d = new Date(dateStr)
  d.setDate(d.getDate() + n)
  return d.toISOString().split('T')[0]
}
function hoursFromNow(h: number) {
  return new Date(Date.now() + h * 3600 * 1000).toISOString()
}
function hoursAgo(h: number) {
  return new Date(Date.now() - h * 3600 * 1000).toISOString()
}

// ─── Dealers ─────────────────────────────────────────────────────────────────

export const DEALERS: Dealer[] = [
  {
    id: 'dealer-001',
    name: 'Bay Area Auto Wholesale',
    licenseNumber: 'CA-DAL-88421',
    city: 'Oakland',
    state: 'CA',
    joinDate: '2023-02-14',
    carsOnLot: 18,
    lifetimeSales: 142,
    reliabilityScore: 4.8,
    contactName: 'Marcus Chen',
    contactEmail: 'marcus@bayareaautowholesale.com',
    verified: true,
    avatarColorIndex: 1,
  },
  {
    id: 'dealer-002',
    name: 'Sacramento Premier Motors',
    licenseNumber: 'CA-DAL-74103',
    city: 'Sacramento',
    state: 'CA',
    joinDate: '2023-04-01',
    carsOnLot: 12,
    lifetimeSales: 98,
    reliabilityScore: 4.6,
    contactName: 'Priya Sharma',
    contactEmail: 'priya@sacpremier.com',
    verified: true,
    avatarColorIndex: 4,
  },
  {
    id: 'dealer-003',
    name: 'Inland Empire Cars',
    licenseNumber: 'CA-DAL-61788',
    city: 'Riverside',
    state: 'CA',
    joinDate: '2023-05-20',
    carsOnLot: 9,
    lifetimeSales: 67,
    reliabilityScore: 4.4,
    contactName: 'Diego Morales',
    contactEmail: 'diego@iecars.com',
    verified: true,
    avatarColorIndex: 0,
  },
  {
    id: 'dealer-004',
    name: 'OC Auto Group',
    licenseNumber: 'CA-DAL-55902',
    city: 'Irvine',
    state: 'CA',
    joinDate: '2023-06-10',
    carsOnLot: 14,
    lifetimeSales: 112,
    reliabilityScore: 4.7,
    contactName: 'Sandra Park',
    contactEmail: 'sandra@ocautogroup.com',
    verified: true,
    avatarColorIndex: 3,
  },
  {
    id: 'dealer-005',
    name: 'San Diego Auto Exchange',
    licenseNumber: 'CA-DAL-49317',
    city: 'San Diego',
    state: 'CA',
    joinDate: '2023-07-15',
    carsOnLot: 11,
    lifetimeSales: 84,
    reliabilityScore: 4.5,
    contactName: 'James Whitfield',
    contactEmail: 'james@sdautoex.com',
    verified: true,
    avatarColorIndex: 5,
  },
  {
    id: 'dealer-006',
    name: 'San Jose Motor Works',
    licenseNumber: 'CA-DAL-38824',
    city: 'San Jose',
    state: 'CA',
    joinDate: '2023-08-02',
    carsOnLot: 7,
    lifetimeSales: 53,
    reliabilityScore: 4.3,
    contactName: 'Aisha Johnson',
    contactEmail: 'aisha@sjmotorworks.com',
    verified: true,
    avatarColorIndex: 6,
  },
  {
    id: 'dealer-007',
    name: 'Fresno Valley Auto',
    licenseNumber: 'CA-DAL-29461',
    city: 'Fresno',
    state: 'CA',
    joinDate: '2023-09-11',
    carsOnLot: 6,
    lifetimeSales: 41,
    reliabilityScore: 4.2,
    contactName: 'Carlos Vega',
    contactEmail: 'carlos@fresnovalleyauto.com',
    verified: true,
    avatarColorIndex: 8,
  },
  {
    id: 'dealer-008',
    name: 'Pasadena Fine Cars',
    licenseNumber: 'CA-DAL-22193',
    city: 'Pasadena',
    state: 'CA',
    joinDate: '2023-10-05',
    carsOnLot: 8,
    lifetimeSales: 59,
    reliabilityScore: 4.6,
    contactName: 'Natalie Brooks',
    contactEmail: 'natalie@pasadenafinecars.com',
    verified: true,
    avatarColorIndex: 2,
  },
  {
    id: 'dealer-009',
    name: 'Long Beach Auto Depot',
    licenseNumber: 'CA-DAL-17742',
    city: 'Long Beach',
    state: 'CA',
    joinDate: '2023-11-18',
    carsOnLot: 5,
    lifetimeSales: 33,
    reliabilityScore: 4.4,
    contactName: 'Kevin Torres',
    contactEmail: 'kevin@lbautodepot.com',
    verified: true,
    avatarColorIndex: 7,
  },
  {
    id: 'dealer-010',
    name: 'Norcal Fleet Solutions',
    licenseNumber: 'CA-DAL-09988',
    city: 'Stockton',
    state: 'CA',
    joinDate: '2024-01-08',
    carsOnLot: 4,
    lifetimeSales: 22,
    reliabilityScore: 4.3,
    contactName: 'Rachel Kim',
    contactEmail: 'rachel@norcalfleetsolutions.com',
    verified: true,
    avatarColorIndex: 9,
  },
]

// ─── Vehicles ─────────────────────────────────────────────────────────────────

export const VEHICLES: Vehicle[] = [
  // ── 5 × auction_live ──────────────────────────────────────────────────────
  {
    id: 'v-001',
    vin: '1HGBH41JXMN109186',
    year: 2021,
    make: 'Honda',
    model: 'Accord',
    trim: 'Sport 2.0T',
    mileage: 38420,
    exteriorColor: 'Sonic Gray Pearl',
    interiorColor: 'Black',
    engine: '2.0L Turbocharged I4 (192 hp)',
    drivetrain: 'FWD',
    transmission: '10-Speed Automatic',
    titleStatus: 'Clean',
    ownerCount: 1,
    accidentCount: 0,
    reservePrice: 19500,
    currentBid: 21250,
    bidIncrement: 250,
    status: 'auction_live',
    auctionStartsAt: hoursAgo(18),
    auctionEndsAt: hoursFromNow(2),
    reconNotes: 'New front brake pads. Minor stone chips on hood touched up. 4 tires at 70% tread. Clean Carfax.',
    photos: ['/cars/accord-1.jpg', '/cars/accord-2.jpg', '/cars/accord-3.jpg'],
    description: 'One-owner lease return. Full service history. Sport package includes 19" wheels, heated seats, adaptive cruise.',
  },
  {
    id: 'v-002',
    vin: '2T1BURHE0JC044442',
    year: 2022,
    make: 'Toyota',
    model: 'Camry',
    trim: 'XSE V6',
    mileage: 27811,
    exteriorColor: 'Midnight Black',
    interiorColor: 'Black/Red',
    engine: '3.5L V6 (301 hp)',
    drivetrain: 'FWD',
    transmission: '8-Speed Automatic',
    titleStatus: 'Clean',
    ownerCount: 1,
    accidentCount: 0,
    reservePrice: 24000,
    currentBid: 25750,
    bidIncrement: 250,
    status: 'auction_live',
    auctionStartsAt: hoursAgo(10),
    auctionEndsAt: hoursFromNow(5),
    reconNotes: 'Dealer recon complete. All 4 tires new. Small rear bumper scuff buffed out. No accidents.',
    photos: ['/cars/camry-1.jpg', '/cars/camry-2.jpg', '/cars/camry-3.jpg'],
    description: 'V6 XSE with moonroof, JBL audio, 12.3" touchscreen. Corporate fleet vehicle, immaculate condition.',
  },
  {
    id: 'v-003',
    vin: '5YJSA1E26MF417829',
    year: 2021,
    make: 'Tesla',
    model: 'Model 3',
    trim: 'Long Range AWD',
    mileage: 31200,
    exteriorColor: 'Pearl White',
    interiorColor: 'White Vegan Leather',
    engine: 'Dual Motor Electric (358 mi EPA)',
    drivetrain: 'AWD',
    transmission: 'Single-Speed Direct Drive',
    titleStatus: 'Clean',
    ownerCount: 1,
    accidentCount: 0,
    reservePrice: 28000,
    currentBid: 30500,
    bidIncrement: 250,
    status: 'auction_live',
    auctionStartsAt: hoursAgo(22),
    auctionEndsAt: hoursFromNow(1.75),  // ~1h 45m
    reconNotes: 'Battery health 97%. FSD capability included. New all-season tires. Minor door ding repaired.',
    photos: ['/cars/tesla-1.jpg', '/cars/tesla-2.jpg', '/cars/tesla-3.jpg'],
    description: 'FSD-equipped LR AWD. 358mi EPA range. Heat pump. Premium audio. Single owner from new.',
  },
  {
    id: 'v-004',
    vin: '1GCPYFED7MZ185436',
    year: 2021,
    make: 'Chevrolet',
    model: 'Silverado 1500',
    trim: 'LT Trail Boss',
    mileage: 44100,
    exteriorColor: 'Mosaic Black',
    interiorColor: 'Jet Black',
    engine: '5.3L EcoTec3 V8 (355 hp)',
    drivetrain: '4WD',
    transmission: '8-Speed Automatic',
    titleStatus: 'Clean',
    ownerCount: 1,
    accidentCount: 0,
    reservePrice: 32000,
    currentBid: 33500,
    bidIncrement: 500,
    status: 'auction_live',
    auctionStartsAt: hoursAgo(6),
    auctionEndsAt: hoursFromNow(8),
    reconNotes: 'Lifted suspension, all-terrain tires new. Bed liner. Tow package. Oil change completed.',
    photos: ['/cars/silverado-1.jpg', '/cars/silverado-2.jpg', '/cars/silverado-3.jpg'],
    description: '2" factory lift. 18" off-road wheels. 5.3L V8. Z71 off-road package. Tows 9,200 lbs.',
  },
  {
    id: 'v-005',
    vin: 'WBAJA7C51JG892034',
    year: 2020,
    make: 'BMW',
    model: '5 Series',
    trim: '530i xDrive',
    mileage: 52300,
    exteriorColor: 'Alpine White',
    interiorColor: 'Cognac Sensatec',
    engine: '2.0L TwinPower Turbo I4 (248 hp)',
    drivetrain: 'AWD (xDrive)',
    transmission: '8-Speed Steptronic',
    titleStatus: 'Clean',
    ownerCount: 2,
    accidentCount: 0,
    reservePrice: 26000,
    currentBid: 27750,
    bidIncrement: 250,
    status: 'auction_live',
    auctionStartsAt: hoursAgo(44),
    auctionEndsAt: hoursFromNow(3.33),  // ~3h 20m
    reconNotes: 'Recent BMW service (oil, filters, brake fluid). Tires 60%. Couple of interior wear marks on driver bolster.',
    photos: ['/cars/bmw-1.jpg', '/cars/bmw-2.jpg', '/cars/bmw-3.jpg'],
    description: 'Luxury sedan with Harman/Kardon audio, gesture control, 360 camera, heated/cooled seats. CPO-eligible.',
  },

  // ── 3 × auction_won / in_transit ──────────────────────────────────────────
  {
    id: 'v-006',
    vin: '1N4BL4BV8MN340281',
    year: 2021,
    make: 'Nissan',
    model: 'Altima',
    trim: 'SR VC-Turbo',
    mileage: 29540,
    reservePrice: 17500,
    winningBid: 19000,
    bidIncrement: 250,
    status: 'auction_won',
    dealerId: 'dealer-002',
    exteriorColor: 'Gun Metallic',
    interiorColor: 'Charcoal',
    reconNotes: 'Clean title. Full detail. Tires at 80%. No accidents.',
    photos: ['/cars/altima-1.jpg', '/cars/altima-2.jpg'],
    description: 'VC-Turbo engine, ProPILOT Assist, Bose audio. Retail-ready condition.',
  },
  {
    id: 'v-007',
    vin: '3FADP4AJ8GM155872',
    year: 2022,
    make: 'Ford',
    model: 'Mustang',
    trim: 'EcoBoost Premium',
    mileage: 18920,
    reservePrice: 28000,
    winningBid: 30250,
    bidIncrement: 250,
    status: 'in_transit',
    dealerId: 'dealer-004',
    exteriorColor: 'Grabber Blue',
    interiorColor: 'Ebony Leather',
    reconNotes: 'Showroom condition. Both keys. Full dealer recon pre-transport.',
    photos: ['/cars/mustang-1.jpg', '/cars/mustang-2.jpg'],
    description: 'Premium EcoBoost fastback. B&O audio, magnetic ride, performance pack.',
  },
  {
    id: 'v-008',
    vin: '2HKRW2H87NH630147',
    year: 2022,
    make: 'Honda',
    model: 'CR-V',
    trim: 'Touring AWD',
    mileage: 22100,
    reservePrice: 27000,
    winningBid: 28500,
    bidIncrement: 250,
    status: 'in_transit',
    dealerId: 'dealer-001',
    exteriorColor: 'Radiant Red',
    interiorColor: 'Gray Leather',
    reconNotes: 'Lease return. No damage. Full Honda service history.',
    photos: ['/cars/crv-1.jpg', '/cars/crv-2.jpg'],
    description: 'Top-trim Touring: 9" touchscreen, wireless CarPlay, HondaSense 360, panoramic roof.',
  },

  // ── 10 × on_lot (varied days held) ────────────────────────────────────────
  {
    id: 'v-009',
    vin: '1FTEX1CP8NFC28832',
    year: 2022,
    make: 'Ford',
    model: 'F-150',
    trim: 'XLT SuperCrew',
    mileage: 31800,
    reservePrice: 33000,
    winningBid: 35500,
    bidIncrement: 500,
    status: 'on_lot',
    dealerId: 'dealer-001',
    lotEntryDate: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    daysOnLot: 12,
    exteriorColor: 'Oxford White',
    interiorColor: 'Medium Earth Gray',
    reconNotes: 'Fleet vehicle. Consistent oil changes. Bed liner factory.',
    photos: ['/cars/f150-1.jpg', '/cars/f150-2.jpg'],
    description: 'XLT 4x4 with tow package, 20" wheels, SYNC 4 infotainment.',
  },
  {
    id: 'v-010',
    vin: 'JTEBU5JR2J5579831',
    year: 2022,
    make: 'Toyota',
    model: '4Runner',
    trim: 'TRD Off-Road',
    mileage: 19400,
    reservePrice: 36000,
    winningBid: 38250,
    bidIncrement: 500,
    status: 'on_lot',
    dealerId: 'dealer-003',
    lotEntryDate: new Date(Date.now() - 34 * 24 * 60 * 60 * 1000).toISOString(),
    daysOnLot: 34,
    exteriorColor: 'Army Green',
    interiorColor: 'Black TRD',
    reconNotes: 'Skid plate, crawl control. TRD suspension. All-terrain tires new.',
    photos: ['/cars/4runner-1.jpg', '/cars/4runner-2.jpg'],
    description: '4WD TRD Off-Road: locking rear diff, KDSS, kinetic dynamic suspension.',
  },
  {
    id: 'v-011',
    vin: '2GNAXUEV2J6272831',
    year: 2022,
    make: 'Chevrolet',
    model: 'Equinox',
    trim: 'LT AWD',
    mileage: 26200,
    reservePrice: 19000,
    winningBid: 20500,
    bidIncrement: 250,
    status: 'on_lot',
    dealerId: 'dealer-005',
    lotEntryDate: new Date(Date.now() - 56 * 24 * 60 * 60 * 1000).toISOString(),
    daysOnLot: 56,
    exteriorColor: 'Iridescent Pearl',
    interiorColor: 'Ash Gray',
    reconNotes: 'One owner. Accident-free Carfax. Oil change + cabin filter.',
    photos: ['/cars/equinox-1.jpg', '/cars/equinox-2.jpg'],
    description: 'AWD with heated seats, remote start, Bose audio. Family SUV, clean title.',
  },
  {
    id: 'v-012',
    vin: '19XFC2F59ME021744',
    year: 2021,
    make: 'Honda',
    model: 'Civic',
    trim: 'Si Sedan',
    mileage: 33700,
    reservePrice: 20000,
    winningBid: 21750,
    bidIncrement: 250,
    status: 'on_lot',
    dealerId: 'dealer-006',
    lotEntryDate: new Date(Date.now() - 71 * 24 * 60 * 60 * 1000).toISOString(),
    daysOnLot: 71,
    exteriorColor: 'Boost Blue Pearl',
    interiorColor: 'Black Sport',
    reconNotes: 'Short-throw shifter, Brembo brakes. Sport suspension. All good.',
    photos: ['/cars/civic-1.jpg', '/cars/civic-2.jpg'],
    description: 'Si with limited slip diff, 6-speed manual, 200hp turbocharged. Driver\'s car.',
  },
  {
    id: 'v-013',
    vin: '4T1G11AK5MU467831',
    year: 2021,
    make: 'Toyota',
    model: 'Camry',
    trim: 'SE Hybrid',
    mileage: 41200,
    reservePrice: 21000,
    winningBid: 22500,
    bidIncrement: 250,
    status: 'on_lot',
    dealerId: 'dealer-002',
    lotEntryDate: new Date(Date.now() - 88 * 24 * 60 * 60 * 1000).toISOString(),
    daysOnLot: 88,
    exteriorColor: 'Cavalry Blue',
    interiorColor: 'Black Fabric',
    reconNotes: 'Hybrid battery health confirmed at Toyota dealer. 46mpg combined.',
    photos: ['/cars/camry-hybrid-1.jpg', '/cars/camry-hybrid-2.jpg'],
    description: 'SE Hybrid — excellent fuel economy, sporty appearance, no range anxiety.',
  },
  {
    id: 'v-014',
    vin: '5J6RW1H87MA013042',
    year: 2021,
    make: 'Honda',
    model: 'Passport',
    trim: 'Elite AWD',
    mileage: 37800,
    reservePrice: 27500,
    winningBid: 29000,
    bidIncrement: 250,
    status: 'on_lot',
    dealerId: 'dealer-004',
    lotEntryDate: new Date(Date.now() - 95 * 24 * 60 * 60 * 1000).toISOString(),
    daysOnLot: 95,
    exteriorColor: 'Sonic Gray Pearl',
    interiorColor: 'Black Leather',
    reconNotes: 'Day-75 check-in completed. Dealer confirmed retail activity. Tires 65%.',
    photos: ['/cars/passport-1.jpg', '/cars/passport-2.jpg'],
    description: 'Elite: tri-zone climate, 10-way power seats, hands-free liftgate, Honda Sensing.',
  },
  {
    id: 'v-015',
    vin: '2T3RFREV0JW834920',
    year: 2022,
    make: 'Toyota',
    model: 'RAV4',
    trim: 'XLE Premium AWD',
    mileage: 28900,
    reservePrice: 28000,
    winningBid: 29750,
    bidIncrement: 250,
    status: 'on_lot',
    dealerId: 'dealer-008',
    lotEntryDate: new Date(Date.now() - 110 * 24 * 60 * 60 * 1000).toISOString(),
    daysOnLot: 110,
    exteriorColor: 'Blueprint',
    interiorColor: 'Light Gray',
    reconNotes: 'Day-75 nudge sent. Dealer opted for month-to-month extension. Decision day approaching.',
    photos: ['/cars/rav4-1.jpg', '/cars/rav4-2.jpg'],
    description: 'XLE Premium with dual pane roof, heated/ventilated seats, 9" display, wireless charging.',
  },
  {
    id: 'v-016',
    vin: '2LMHJ5AT4FBL77042',
    year: 2020,
    make: 'Lexus',
    model: 'RX',
    trim: 'RX 350 F Sport',
    mileage: 58100,
    reservePrice: 30000,
    winningBid: 32500,
    bidIncrement: 500,
    status: 'on_lot',
    dealerId: 'dealer-009',
    lotEntryDate: new Date(Date.now() - 118 * 24 * 60 * 60 * 1000).toISOString(),
    daysOnLot: 118,
    exteriorColor: 'Nebula Gray',
    interiorColor: 'Rioja Red',
    reconNotes: 'Approaching 120-day decision deadline. Dealer notified. F-Sport: 20" wheels, Torsen LSD, sport suspension.',
    photos: ['/cars/lexus-rx-1.jpg', '/cars/lexus-rx-2.jpg'],
    description: 'F Sport with Mark Levinson audio, semi-aniline leather, panoramic roof, 310hp V6.',
  },
  {
    id: 'v-017',
    vin: '1FA6P8TH3J5139431',
    year: 2021,
    make: 'Ford',
    model: 'Mustang',
    trim: 'GT Premium Fastback',
    mileage: 21300,
    reservePrice: 31000,
    winningBid: 33000,
    bidIncrement: 500,
    status: 'on_lot',
    dealerId: 'dealer-007',
    lotEntryDate: new Date(Date.now() - 44 * 24 * 60 * 60 * 1000).toISOString(),
    daysOnLot: 44,
    exteriorColor: 'Race Red',
    interiorColor: 'Ebony',
    reconNotes: 'Magnetic ride. Brembo brakes. Active exhaust. Single owner.',
    photos: ['/cars/mustang-gt-1.jpg', '/cars/mustang-gt-2.jpg'],
    description: '5.0 Coyote V8, 460hp. Performance Pack 1. Manual 6-speed. Low miles for the year.',
  },
  {
    id: 'v-018',
    vin: '3N1AB8CV7MY210041',
    year: 2021,
    make: 'Nissan',
    model: 'Sentra',
    trim: 'SR Turbo',
    mileage: 18700,
    reservePrice: 14000,
    winningBid: 15250,
    bidIncrement: 250,
    status: 'on_lot',
    dealerId: 'dealer-010',
    lotEntryDate: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000).toISOString(),
    daysOnLot: 22,
    exteriorColor: 'Deep Blue Pearl',
    interiorColor: 'Charcoal Sport',
    reconNotes: 'Near-new condition. 18" sport wheels. All-season tires good.',
    photos: ['/cars/sentra-1.jpg', '/cars/sentra-2.jpg'],
    description: 'SR Turbo: sport-tuned suspension, LED lighting, ProPILOT Assist, Bose audio.',
  },

  // ── 4 × sold / paid ───────────────────────────────────────────────────────
  {
    id: 'v-019',
    vin: '5FNRL6H99LB067301',
    year: 2020,
    make: 'Honda',
    model: 'Odyssey',
    trim: 'Touring',
    mileage: 49200,
    reservePrice: 26000,
    winningBid: 27500,
    bidIncrement: 250,
    status: 'sold',
    dealerId: 'dealer-001',
    exteriorColor: 'Lunar Silver',
    interiorColor: 'Beige Leather',
    reconNotes: 'Vacuum-sealed interior. All rows present. Magic Slide seats operational.',
    photos: ['/cars/odyssey-1.jpg'],
    description: 'Touring minivan: rear entertainment, magic slide, 19-speaker audio, semi-auto sliding doors.',
  },
  {
    id: 'v-020',
    vin: '1C4RJFBG4MC718033',
    year: 2021,
    make: 'Jeep',
    model: 'Grand Cherokee',
    trim: 'Limited 4x4',
    mileage: 35600,
    reservePrice: 30000,
    winningBid: 32000,
    bidIncrement: 500,
    status: 'paid',
    dealerId: 'dealer-003',
    exteriorColor: 'Diamond Black',
    interiorColor: 'Capel/Black',
    reconNotes: 'Wire received. Title released to dealer.',
    photos: ['/cars/grand-cherokee-1.jpg'],
    description: 'Limited with Quadra-Trac II, heated/cooled seats, panoramic sunroof.',
  },
  {
    id: 'v-021',
    vin: '5YJ3E1EA8KF321042',
    year: 2019,
    make: 'Tesla',
    model: 'Model 3',
    trim: 'Standard Range Plus',
    mileage: 62400,
    reservePrice: 20000,
    winningBid: 21500,
    bidIncrement: 250,
    status: 'paid',
    dealerId: 'dealer-005',
    exteriorColor: 'Midnight Silver',
    interiorColor: 'Black',
    reconNotes: 'Battery health 89%. Clean. Both keys present. Wire confirmed.',
    photos: ['/cars/tesla-sr-1.jpg'],
    description: 'Standard Range+ with Autopilot. Great daily driver. Title released.',
  },
  {
    id: 'v-022',
    vin: '4T4BF1FK2ER414029',
    year: 2020,
    make: 'Toyota',
    model: 'Camry',
    trim: 'LE',
    mileage: 44800,
    reservePrice: 16500,
    winningBid: 17800,
    bidIncrement: 250,
    status: 'sold',
    dealerId: 'dealer-007',
    exteriorColor: 'Celestial Silver',
    interiorColor: 'Ash Fabric',
    reconNotes: 'Clean, straightforward sedan. New tires. Wire pending.',
    photos: ['/cars/camry-le-1.jpg'],
    description: 'Reliable base Camry LE. 39mpg hwy, Toyota Safety Sense 2.0.',
  },

  // ── 2 × returned / recalled ───────────────────────────────────────────────
  {
    id: 'v-023',
    vin: '3VWFE21C04M000001',
    year: 2018,
    make: 'Volkswagen',
    model: 'Golf',
    trim: 'GTI S',
    mileage: 71200,
    reservePrice: 14000,
    winningBid: 15000,
    bidIncrement: 250,
    status: 'returned',
    dealerId: 'dealer-006',
    exteriorColor: 'Pure White',
    interiorColor: 'Titan Black',
    reconNotes: 'Dealer returned at day-120 decision point. Car back in admin possession. Recon needed: front bumper parking sensor fault.',
    photos: ['/cars/golf-gti-1.jpg'],
    description: 'GTI with DCC adaptive suspension, Fender audio, 220hp. High miles but well maintained.',
  },
  {
    id: 'v-024',
    vin: '1GNSKCKD4ER214902',
    year: 2019,
    make: 'Chevrolet',
    model: 'Tahoe',
    trim: 'LT 4WD',
    mileage: 88300,
    reservePrice: 28000,
    winningBid: 29500,
    bidIncrement: 500,
    status: 'recalled',
    dealerId: 'dealer-009',
    exteriorColor: 'Summit White',
    interiorColor: 'Cocoa/Dune',
    reconNotes: 'Recalled: two consecutive missed carry payments (months 3 & 4). 14-day notice served. Car retrieved.',
    photos: ['/cars/tahoe-1.jpg'],
    description: 'Large SUV, third row, Bose audio. Recalled due to non-payment.',
  },

  // ── 1 × draft ─────────────────────────────────────────────────────────────
  {
    id: 'v-025',
    vin: '5NPE24AF9FH126321',
    year: 2023,
    make: 'Hyundai',
    model: 'Sonata',
    trim: 'N Line',
    mileage: 11200,
    reservePrice: 22000,
    bidIncrement: 250,
    status: 'draft',
    exteriorColor: 'Shimmering Silver',
    interiorColor: 'Black N Line Sport',
    reconNotes: 'In prep. Photos scheduled. Recon complete: paint correction, ceramic coat.',
    photos: [],
    description: 'N Line with sport-tuned suspension, 275hp turbocharged engine. Nearly new.',
  },
]

// ─── Bids ─────────────────────────────────────────────────────────────────────

const NOW = Date.now()
const hr = 3600 * 1000

export const BIDS: Bid[] = [
  // v-001 Honda Accord — closing in 2h
  { id: 'b-001', vehicleId: 'v-001', dealerId: 'dealer-003', amount: 19500, placedAt: new Date(NOW - 6 * hr).toISOString(), isWinning: false },
  { id: 'b-002', vehicleId: 'v-001', dealerId: 'dealer-007', amount: 20000, placedAt: new Date(NOW - 5 * hr).toISOString(), isWinning: false },
  { id: 'b-003', vehicleId: 'v-001', dealerId: 'dealer-005', amount: 20500, placedAt: new Date(NOW - 4 * hr).toISOString(), isWinning: false },
  { id: 'b-004', vehicleId: 'v-001', dealerId: 'dealer-003', amount: 21000, placedAt: new Date(NOW - 3 * hr).toISOString(), isWinning: false },
  { id: 'b-005', vehicleId: 'v-001', dealerId: 'dealer-010', amount: 21250, placedAt: new Date(NOW - 90 * 60 * 1000).toISOString(), isWinning: true },

  // v-002 Toyota Camry XSE — closing in 5h
  { id: 'b-006', vehicleId: 'v-002', dealerId: 'dealer-001', amount: 24000, placedAt: new Date(NOW - 8 * hr).toISOString(), isWinning: false },
  { id: 'b-007', vehicleId: 'v-002', dealerId: 'dealer-004', amount: 24500, placedAt: new Date(NOW - 7 * hr).toISOString(), isWinning: false },
  { id: 'b-008', vehicleId: 'v-002', dealerId: 'dealer-008', amount: 25000, placedAt: new Date(NOW - 5 * hr).toISOString(), isWinning: false },
  { id: 'b-009', vehicleId: 'v-002', dealerId: 'dealer-001', amount: 25500, placedAt: new Date(NOW - 3 * hr).toISOString(), isWinning: false },
  { id: 'b-010', vehicleId: 'v-002', dealerId: 'dealer-006', amount: 25750, placedAt: new Date(NOW - 45 * 60 * 1000).toISOString(), isWinning: true },

  // v-003 Tesla Model 3 — closing in ~1h 45m (urgent!)
  { id: 'b-011', vehicleId: 'v-003', dealerId: 'dealer-002', amount: 28000, placedAt: new Date(NOW - 5 * hr).toISOString(), isWinning: false },
  { id: 'b-012', vehicleId: 'v-003', dealerId: 'dealer-009', amount: 28500, placedAt: new Date(NOW - 4 * hr).toISOString(), isWinning: false },
  { id: 'b-013', vehicleId: 'v-003', dealerId: 'dealer-001', amount: 29000, placedAt: new Date(NOW - 3 * hr).toISOString(), isWinning: false },
  { id: 'b-014', vehicleId: 'v-003', dealerId: 'dealer-005', amount: 29750, placedAt: new Date(NOW - 2 * hr).toISOString(), isWinning: false },
  { id: 'b-015', vehicleId: 'v-003', dealerId: 'dealer-002', amount: 30000, placedAt: new Date(NOW - 30 * 60 * 1000).toISOString(), isWinning: false },
  { id: 'b-016', vehicleId: 'v-003', dealerId: 'dealer-004', amount: 30500, placedAt: new Date(NOW - 10 * 60 * 1000).toISOString(), isWinning: true },

  // v-004 Silverado Trail Boss — closing in 8h
  { id: 'b-017', vehicleId: 'v-004', dealerId: 'dealer-007', amount: 32000, placedAt: new Date(NOW - 10 * hr).toISOString(), isWinning: false },
  { id: 'b-018', vehicleId: 'v-004', dealerId: 'dealer-003', amount: 32500, placedAt: new Date(NOW - 8 * hr).toISOString(), isWinning: false },
  { id: 'b-019', vehicleId: 'v-004', dealerId: 'dealer-010', amount: 33000, placedAt: new Date(NOW - 6 * hr).toISOString(), isWinning: false },
  { id: 'b-020', vehicleId: 'v-004', dealerId: 'dealer-007', amount: 33500, placedAt: new Date(NOW - 2 * hr).toISOString(), isWinning: true },

  // v-005 BMW 5 Series — closing in ~3h 20m
  { id: 'b-021', vehicleId: 'v-005', dealerId: 'dealer-008', amount: 26000, placedAt: new Date(NOW - 7 * hr).toISOString(), isWinning: false },
  { id: 'b-022', vehicleId: 'v-005', dealerId: 'dealer-004', amount: 26500, placedAt: new Date(NOW - 5 * hr).toISOString(), isWinning: false },
  { id: 'b-023', vehicleId: 'v-005', dealerId: 'dealer-001', amount: 27000, placedAt: new Date(NOW - 4 * hr).toISOString(), isWinning: false },
  { id: 'b-024', vehicleId: 'v-005', dealerId: 'dealer-008', amount: 27500, placedAt: new Date(NOW - 2 * hr).toISOString(), isWinning: false },
  { id: 'b-025', vehicleId: 'v-005', dealerId: 'dealer-006', amount: 27750, placedAt: new Date(NOW - 40 * 60 * 1000).toISOString(), isWinning: true },
]

// ─── Contracts ────────────────────────────────────────────────────────────────
// monthlyRent removed — carry = winningBid * PLATFORM.CARRY_RATE_MONTHLY

export const CONTRACTS: Contract[] = [
  { id: 'c-001', vehicleId: 'v-009', dealerId: 'dealer-001', winningBid: 35500, startDate: daysAgo(12), decisionDeadline: addDays(daysAgo(12), 120), status: 'active' },
  { id: 'c-002', vehicleId: 'v-010', dealerId: 'dealer-003', winningBid: 38250, startDate: daysAgo(34), decisionDeadline: addDays(daysAgo(34), 120), status: 'active' },
  { id: 'c-003', vehicleId: 'v-011', dealerId: 'dealer-005', winningBid: 20500, startDate: daysAgo(56), decisionDeadline: addDays(daysAgo(56), 120), status: 'active' },
  { id: 'c-004', vehicleId: 'v-012', dealerId: 'dealer-006', winningBid: 21750, startDate: daysAgo(71), decisionDeadline: addDays(daysAgo(71), 120), status: 'active', nudgeSentAt: daysAgo(71 - 75 + 75) },
  { id: 'c-005', vehicleId: 'v-013', dealerId: 'dealer-002', winningBid: 22500, startDate: daysAgo(88), decisionDeadline: addDays(daysAgo(88), 120), status: 'active', nudgeSentAt: daysAgo(88 - 75) },
  { id: 'c-006', vehicleId: 'v-014', dealerId: 'dealer-004', winningBid: 29000, startDate: daysAgo(95), decisionDeadline: addDays(daysAgo(95), 120), status: 'active', nudgeSentAt: daysAgo(95 - 75) },
  { id: 'c-007', vehicleId: 'v-015', dealerId: 'dealer-008', winningBid: 29750, startDate: daysAgo(110), decisionDeadline: addDays(daysAgo(110), 120), status: 'extended', nudgeSentAt: daysAgo(110 - 75) },
  { id: 'c-008', vehicleId: 'v-016', dealerId: 'dealer-009', winningBid: 32500, startDate: daysAgo(118), decisionDeadline: addDays(daysAgo(118), 120), status: 'extended', nudgeSentAt: daysAgo(118 - 75) },
  { id: 'c-009', vehicleId: 'v-017', dealerId: 'dealer-007', winningBid: 33000, startDate: daysAgo(44), decisionDeadline: addDays(daysAgo(44), 120), status: 'active' },
  { id: 'c-010', vehicleId: 'v-018', dealerId: 'dealer-010', winningBid: 15250, startDate: daysAgo(22), decisionDeadline: addDays(daysAgo(22), 120), status: 'active' },
  { id: 'c-011', vehicleId: 'v-019', dealerId: 'dealer-001', winningBid: 27500, startDate: daysAgo(70), decisionDeadline: addDays(daysAgo(70), 120), status: 'completed' },
  { id: 'c-012', vehicleId: 'v-020', dealerId: 'dealer-003', winningBid: 32000, startDate: daysAgo(95), decisionDeadline: addDays(daysAgo(95), 120), status: 'completed' },
  { id: 'c-013', vehicleId: 'v-021', dealerId: 'dealer-005', winningBid: 21500, startDate: daysAgo(60), decisionDeadline: addDays(daysAgo(60), 120), status: 'completed' },
  { id: 'c-014', vehicleId: 'v-022', dealerId: 'dealer-007', winningBid: 17800, startDate: daysAgo(55), decisionDeadline: addDays(daysAgo(55), 120), status: 'completed' },
  { id: 'c-015', vehicleId: 'v-023', dealerId: 'dealer-006', winningBid: 15000, startDate: daysAgo(130), decisionDeadline: addDays(daysAgo(130), 120), status: 'returned' },
  { id: 'c-016', vehicleId: 'v-024', dealerId: 'dealer-009', winningBid: 29500, startDate: daysAgo(140), decisionDeadline: addDays(daysAgo(140), 120), status: 'recalled', recallNoticeAt: daysAgo(20) },
]

// ─── Carry Payments (formerly Rent Payments) ──────────────────────────────────
// amount = Math.round(winningBid * PLATFORM.CARRY_RATE_MONTHLY)
// c-001 (v-009, bid $35,500) → carry $621/mo
// c-002 (v-010, bid $38,250) → carry $669/mo
// c-003 (v-011, bid $20,500) → carry $359/mo
// c-004 (v-012, bid $21,750) → carry $381/mo
// c-005 (v-013, bid $22,500) → carry $394/mo
// c-006 (v-014, bid $29,000) → carry $508/mo
// c-007 (v-015, bid $29,750) → carry $521/mo
// c-008 (v-016, bid $32,500) → carry $569/mo
// c-016 (v-024, bid $29,500) → carry $516/mo

export const CARRY_PAYMENTS: CarryPayment[] = [
  // v-010 (34 days) — first payment upcoming
  { id: 'cp-001', contractId: 'c-002', dealerId: 'dealer-003', vehicleId: 'v-010', amount: 669, dueDate: addDays(daysAgo(34), 30), status: 'pending' },
  // v-011 (56 days) — one paid, one upcoming
  { id: 'cp-002', contractId: 'c-003', dealerId: 'dealer-005', vehicleId: 'v-011', amount: 359, dueDate: daysAgo(26), paidAt: daysAgo(24), status: 'paid' },
  { id: 'cp-003', contractId: 'c-003', dealerId: 'dealer-005', vehicleId: 'v-011', amount: 359, dueDate: addDays(daysAgo(56), 60), status: 'pending' },
  // v-012 (71 days) — two paid
  { id: 'cp-004', contractId: 'c-004', dealerId: 'dealer-006', vehicleId: 'v-012', amount: 381, dueDate: daysAgo(41), paidAt: daysAgo(40), status: 'paid' },
  { id: 'cp-005', contractId: 'c-004', dealerId: 'dealer-006', vehicleId: 'v-012', amount: 381, dueDate: daysAgo(11), paidAt: daysAgo(10), status: 'paid' },
  // v-013 (88 days) — two paid, one pending
  { id: 'cp-006', contractId: 'c-005', dealerId: 'dealer-002', vehicleId: 'v-013', amount: 394, dueDate: daysAgo(58), paidAt: daysAgo(57), status: 'paid' },
  { id: 'cp-007', contractId: 'c-005', dealerId: 'dealer-002', vehicleId: 'v-013', amount: 394, dueDate: daysAgo(28), paidAt: daysAgo(27), status: 'paid' },
  { id: 'cp-008', contractId: 'c-005', dealerId: 'dealer-002', vehicleId: 'v-013', amount: 394, dueDate: addDays(daysAgo(88), 90), status: 'pending' },
  // v-014 (95 days) — three paid
  { id: 'cp-009', contractId: 'c-006', dealerId: 'dealer-004', vehicleId: 'v-014', amount: 508, dueDate: daysAgo(65), paidAt: daysAgo(64), status: 'paid' },
  { id: 'cp-010', contractId: 'c-006', dealerId: 'dealer-004', vehicleId: 'v-014', amount: 508, dueDate: daysAgo(35), paidAt: daysAgo(35), status: 'paid' },
  { id: 'cp-011', contractId: 'c-006', dealerId: 'dealer-004', vehicleId: 'v-014', amount: 508, dueDate: daysAgo(5), paidAt: daysAgo(5), status: 'paid' },
  // v-015 (110 days, extended) — three paid
  { id: 'cp-012', contractId: 'c-007', dealerId: 'dealer-008', vehicleId: 'v-015', amount: 521, dueDate: daysAgo(80), paidAt: daysAgo(79), status: 'paid' },
  { id: 'cp-013', contractId: 'c-007', dealerId: 'dealer-008', vehicleId: 'v-015', amount: 521, dueDate: daysAgo(50), paidAt: daysAgo(50), status: 'paid' },
  { id: 'cp-014', contractId: 'c-007', dealerId: 'dealer-008', vehicleId: 'v-015', amount: 521, dueDate: daysAgo(20), paidAt: daysAgo(19), status: 'paid' },
  // v-016 (118 days, extended) — three paid
  { id: 'cp-015', contractId: 'c-008', dealerId: 'dealer-009', vehicleId: 'v-016', amount: 569, dueDate: daysAgo(88), paidAt: daysAgo(87), status: 'paid' },
  { id: 'cp-016', contractId: 'c-008', dealerId: 'dealer-009', vehicleId: 'v-016', amount: 569, dueDate: daysAgo(58), paidAt: daysAgo(58), status: 'paid' },
  { id: 'cp-017', contractId: 'c-008', dealerId: 'dealer-009', vehicleId: 'v-016', amount: 569, dueDate: daysAgo(28), paidAt: daysAgo(28), status: 'paid' },
  // v-024 recalled — one paid, two overdue (triggered recall)
  { id: 'cp-018', contractId: 'c-016', dealerId: 'dealer-009', vehicleId: 'v-024', amount: 516, dueDate: daysAgo(110), paidAt: daysAgo(109), status: 'paid' },
  { id: 'cp-019', contractId: 'c-016', dealerId: 'dealer-009', vehicleId: 'v-024', amount: 516, dueDate: daysAgo(80), status: 'overdue' },
  { id: 'cp-020', contractId: 'c-016', dealerId: 'dealer-009', vehicleId: 'v-024', amount: 516, dueDate: daysAgo(50), status: 'overdue' },
]

// ─── Personas ─────────────────────────────────────────────────────────────────

export const PERSONAS: Persona[] = [
  { type: 'admin', label: 'Admin' },
  { type: 'dealer', dealerId: 'dealer-001', label: 'Dealer: Bay Area Auto' },
  { type: 'dealer', dealerId: 'dealer-002', label: 'Dealer: Sacramento Premier' },
]

// ─── Query Helpers ────────────────────────────────────────────────────────────

export function getDealerById(id: string) {
  return DEALERS.find((d) => d.id === id)
}

export function getVehicleById(id: string) {
  return VEHICLES.find((v) => v.id === id)
}

export function getBidsForVehicle(vehicleId: string) {
  return BIDS.filter((b) => b.vehicleId === vehicleId).sort(
    (a, b) => new Date(a.placedAt).getTime() - new Date(b.placedAt).getTime()
  )
}

export function getContractForVehicle(vehicleId: string) {
  return CONTRACTS.find((c) => c.vehicleId === vehicleId)
}

export function getVehiclesForDealer(dealerId: string) {
  return VEHICLES.filter((v) => v.dealerId === dealerId)
}

export function getActiveBidsForDealer(dealerId: string) {
  const liveVehicleIds = VEHICLES.filter((v) => v.status === 'auction_live').map((v) => v.id)
  return BIDS.filter((b) => b.dealerId === dealerId && liveVehicleIds.includes(b.vehicleId))
}

export function getCarryForContract(contractId: string) {
  return CARRY_PAYMENTS.filter((r) => r.contractId === contractId)
}

export function getDealerOnLotVehicles(dealerId: string) {
  return VEHICLES.filter((v) => v.dealerId === dealerId && v.status === 'on_lot')
}

export function getLiveAuctions() {
  return VEHICLES.filter((v) => v.status === 'auction_live')
}

export function getAtRiskVehicles() {
  return VEHICLES.filter(
    (v) => v.status === 'on_lot' && v.daysOnLot !== undefined && v.daysOnLot >= 75
  ).sort((a, b) => (b.daysOnLot ?? 0) - (a.daysOnLot ?? 0))
}
