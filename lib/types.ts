// ─── Vehicle ─────────────────────────────────────────────────────────────────

export type VehicleStatus =
  | 'draft'
  | 'auction_live'
  | 'auction_won'
  | 'in_transit'
  | 'on_lot'
  | 'sold'
  | 'paid'
  | 'returned'
  | 'recalled'

export interface Vehicle {
  id: string
  vin: string
  year: number
  make: string
  model: string
  trim: string
  mileage: number
  exteriorColor: string
  interiorColor: string
  engine?: string
  drivetrain?: string
  transmission?: string
  titleStatus?: string
  ownerCount?: number
  accidentCount?: number
  reservePrice: number
  currentBid?: number
  winningBid?: number
  status: VehicleStatus
  dealerId?: string           // assigned dealer once auction_won or later
  auctionStartsAt?: string    // ISO timestamp
  auctionEndsAt?: string      // ISO timestamp
  bidIncrement: number        // minimum bid step in dollars (default 250)
  lotEntryDate?: string       // ISO timestamp, set when status → on_lot
  daysOnLot?: number          // stored for seed convenience; derived at runtime in real app
  reconNotes: string
  photos: string[]            // paths under /public/
  description: string
}

// ─── Dealer ──────────────────────────────────────────────────────────────────

export interface Dealer {
  id: string
  name: string
  licenseNumber: string
  city: string
  state: string
  joinDate: string            // ISO date
  carsOnLot: number
  lifetimeSales: number
  reliabilityScore: number    // 4.2–4.9
  contactName: string
  contactEmail: string
  verified: boolean
  avatarColorIndex: number    // 0–9, maps to DEALER_AVATAR_COLORS
}

// ─── Bid ─────────────────────────────────────────────────────────────────────

export interface Bid {
  id: string
  vehicleId: string
  dealerId: string
  amount: number
  placedAt: string            // ISO timestamp
  isWinning: boolean
}

// ─── Contract ────────────────────────────────────────────────────────────────

export type ContractStatus = 'active' | 'extended' | 'completed' | 'returned' | 'recalled'

export interface Contract {
  id: string
  vehicleId: string
  dealerId: string
  winningBid: number
  // monthlyRent removed — carry is derived: winningBid * CARRY_RATE_MONTHLY
  startDate: string           // ISO date — when car hit lot
  decisionDeadline: string    // startDate + 120 days
  status: ContractStatus
  nudgeSentAt?: string        // ISO date — day 75 nudge
  recallNoticeAt?: string     // ISO date — if recalled
}

// ─── Carry Payment (formerly RentPayment) ────────────────────────────────────
// amount = Math.round(winningBid * CARRY_RATE_MONTHLY) at contract creation

export type CarryStatus = 'paid' | 'pending' | 'overdue'

export interface CarryPayment {
  id: string
  contractId: string
  dealerId: string
  vehicleId: string
  amount: number              // derived: winningBid * 0.0175
  dueDate: string
  paidAt?: string
  status: CarryStatus
}

// ─── Platform Stats (derived constants) ──────────────────────────────────────

export interface PlatformStats {
  totalCarsOnLot: number
  activeDealers: number
  monthlyCarryRevenue: number
  monthlyTransactionRevenue: number
  totalMRR: number
  gmvUnderManagement: number
  avgWinningBid: number
  avgHoldDays: number
  carsSoldPerMonth: number
  monthlyTransactionVolume: number
  platformTakeRate: number
  carryRateMonthly: number
  momGrowthRate: number
}

// ─── Persona ─────────────────────────────────────────────────────────────────

export type PersonaType = 'admin' | 'dealer'

export interface Persona {
  type: PersonaType
  dealerId?: string           // set when type === 'dealer'
  label: string
}

// ─── MRR Chart Data ──────────────────────────────────────────────────────────

export interface MrrDataPoint {
  month: string
  carryRevenue: number
  transactionRevenue: number
  total: number
}
