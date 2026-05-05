import { getVehicleById, getBidsForVehicle } from '@/lib/seed'
import { notFound } from 'next/navigation'
import { AuctionPageClient } from './auction-client'

export default async function AuctionDetailPage({
  params,
}: {
  params: Promise<{ vehicleId: string }>
}) {
  const { vehicleId } = await params
  const vehicle = getVehicleById(vehicleId)

  if (!vehicle || vehicle.status !== 'auction_live') notFound()

  const bids = getBidsForVehicle(vehicleId)

  return <AuctionPageClient vehicle={vehicle} initialBids={bids} />
}
