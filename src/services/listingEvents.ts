import { supabase } from "./supabase"

export type ListingEventType =
  | "call_click"
  | "phone_copy"
  | "chat_start"
  | "favorite_add"
  | "favorite_remove"
  | "report_submit"
  | "view"

export type ListingEventRow = {
  id: string
  listing_id: string
  seller_id: string | null
  actor_id: string | null
  actor_role: string
  event_type: ListingEventType | string
  phone_number: string | null
  metadata: Record<string, any> | null
  created_at: string
}

export async function trackListingEvent(params: {
  listingId: string
  sellerId?: string | null
  eventType: ListingEventType
  phoneNumber?: string | null
  metadata?: Record<string, unknown>
}) {
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession()
    const user = session?.user ?? null

    let actorRole = "guest"
    if (user) {
      const { data: prof } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle()
      actorRole = prof?.role || "buyer"
    }

    await supabase.from("listing_events").insert({
      listing_id: params.listingId,
      seller_id: params.sellerId ?? null,
      actor_id: user?.id ?? null,
      actor_role: actorRole,
      event_type: params.eventType,
      phone_number: params.phoneNumber ?? null,
      metadata: {
        user_agent: typeof navigator !== "undefined" ? navigator.userAgent : null,
        ...(params.metadata || {}),
      },
    })
  } catch (err) {
    console.warn("trackListingEvent failed:", err)
  }
}