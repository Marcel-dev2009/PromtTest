import ComingSoon from "@/components/coming-soon"
import { getComingSoonPage } from "@/lib/content/coming-soon"
import FullScreenStore from "@/components/vault/full-screen-store"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata = {
  title: "Store | My Vault | Owoh Rejoice",
  description: "Browse and purchase premium digital and physical products by Owoh Rejoice.",
}

export default async function StorePage() {
  const comingSoon = await getComingSoonPage("/my-vault/store")
  if (comingSoon.enabled) {
    return (
      <ComingSoon
        title={comingSoon.title ?? undefined}
        description={comingSoon.description ?? undefined}
        estimatedDate={comingSoon.estimated_date ?? undefined}
        showNotifyMe={comingSoon.show_notify_me ?? undefined}
      />
    )
  }

  const storefrontUrl = process.env.SQUADCO_STOREFRONT_URL ?? "https://pay.squadco.com/ZCYEVSHX"

  return <FullScreenStore storefrontUrl={storefrontUrl} />
}
