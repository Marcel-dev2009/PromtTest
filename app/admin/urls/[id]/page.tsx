import { notFound } from "next/navigation"
import { getUrlById } from "@/lib/db"
import { EditUrlClient } from "./edit-url-client"

interface Props {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function UrlPage({ params }: Props) {
  const { id } = await params
  const url = await getUrlById(id)

  if (!url) {
    notFound()
  }

  return <EditUrlClient url={url} id={id} />
}
