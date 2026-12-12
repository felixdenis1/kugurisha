import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { supabase } from "../services/supabase"

type Category = { id: string; name: string }
type PreviousPhoneOption = { number: string; lastUsedAt: string }
type IconProps = { className?: string }

// Updated Icons including the Warning icon for legal
const Icon = {
  Pencil: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.5 7.125L16.875 4.5" /></svg>
  ),
  Grid: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
  ),
  Tag: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 6h.008v.008H6V6z" /></svg>
  ),
  Document: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
  ),
  Pin: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
  ),
  Phone: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
  ),
  Camera: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" /></svg>
  ),
  Chat: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
  ),
  Check: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M4.5 12.75l6 6 9-13.5" /></svg>
  ),
  Alert: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /></svg>
  ),
  ArrowLeft: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
  ),
  Close: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
  ),
  Trash: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
  ),
  Sparkles: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" /></svg>
  ),
  Eye: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
  ),
  Image: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z" /></svg>
  ),
  Plus: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 4.5v15m7.5-7.5h-15" /></svg>
  ),
  Shield: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
  ),
  Clock: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  ),
  Home: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="m3 10 9-7 9 7" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 9v11h14V9" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 20v-6h6v6" /></svg>
  ),
  Door: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="3" y="3" width="18" height="18" rx="2" strokeWidth={1.8} /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 3v18" /></svg>
  ),
  Building: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 21h18" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 21V7l8-4 8 4v14" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 21v-6h6v6" /></svg>
  ),
  Bed: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 10h18M3 14h18M3 18h18M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3" /></svg>
  ),
  Bath: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12h18M5 12v5a3 3 0 003 3h8a3 3 0 003-3v-5M7 12V6a2 2 0 012-2h1a2 2 0 012 2" /></svg>
  ),
  Sofa: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 12V8a3 3 0 013-3h10a3 3 0 013 3v4M4 12h16v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5zM7 19v2M17 19v2" /></svg>
  ),
  Car: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 13l1.5-4.5A2 2 0 018.4 7h7.2a2 2 0 011.9 1.5L19 13m-14 0h14m-14 0v5a1 1 0 001 1h1a1 1 0 001-1v-1h8v1a1 1 0 001 1h1a1 1 0 001-1v-5M7.5 16h.01M16.5 16h.01" /></svg>
  ),
  Tool: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" /></svg>
  ),
  Box: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" /></svg>
  ),
  ChevronDown: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
  ),
  Warning: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
  ),
}

function safeUUID(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID()
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === "x" ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

type RentalCategory = "inzu" | "imodoka" | "ibikoresho" | "ibindi"
type PropertyType = "icyumba" | "aparitama" | "inzu"

const RENTAL_CATEGORIES = [
  { value: "inzu", label: "Inzu", icon: Icon.Home, hint: "Icyumba, aparitama, inzu" },
  { value: "imodoka", label: "Imodoka", icon: Icon.Car, hint: "Imodoka, moto, bikes" },
  { value: "ibikoresho", label: "Ibikoresho", icon: Icon.Tool, hint: "Ibyuma, ibikoresho" },
  { value: "ibindi", label: "Ibindi", icon: Icon.Box, hint: "Ibindi bintu" },
] as const

const PROPERTY_TYPES = [
  { value: "icyumba", label: "Icyumba", icon: Icon.Door, hint: "Icyumba cyigenga" },
  { value: "aparitama", label: "Aparitama", icon: Icon.Building, hint: "Aparitama yigenga" },
  { value: "inzu", label: "Inzu", icon: Icon.Home, hint: "Inzu yuzuye" },
] as const

const BEDROOM_OPTIONS = ["1", "2", "3", "4", "5", "6+"]
const BATHROOM_OPTIONS = ["1", "2", "3", "4+"]

const RENTAL_LABEL: Record<RentalCategory, string> = {
  inzu: "Inzu",
  imodoka: "Imodoka",
  ibikoresho: "Ibikoresho",
  ibindi: "Ibindi",
}

type StepKey = "title" | "category" | "price" | "description" | "location" | "phone" | "images" | "done"

const STEPS: { key: StepKey; label: string; icon: React.ComponentType<IconProps> }[] = [
  { key: "title", label: "Izina", icon: Icon.Pencil },
  { key: "category", label: "Icyiciro", icon: Icon.Grid },
  { key: "price", label: "Igiciro", icon: Icon.Tag },
  { key: "description", label: "Ibisobanuro", icon: Icon.Document },
  { key: "location", label: "Aho giherereye", icon: Icon.Pin },
  { key: "phone", label: "Telefoni", icon: Icon.Phone },
  { key: "images", label: "Amafoto", icon: Icon.Camera },
]

export default function CreateListing() {
  const navigate = useNavigate()
  const formRef = useRef<HTMLFormElement | null>(null)
  const submittingRef = useRef(false)

  const [termsAccepted, setTermsAccepted] = useState(false)
  const [termsChecked, setTermsChecked] = useState(false)

  const [stepIndex, setStepIndex] = useState(0)

  const [categories, setCategories] = useState<Category[]>([])
  const [images, setImages] = useState<File[]>([])
  const [previewUrls, setPreviewUrls] = useState<string[]>([])
  const [activePreviewIndex, setActivePreviewIndex] = useState(0)

  const [title, setTitle] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState("")
  const [listingType, setListingType] = useState("sale")
  const [condition, setCondition] = useState("used")

  const [rentalCategory, setRentalCategory] = useState<RentalCategory>("inzu")
  const [propertyType, setPropertyType] = useState<PropertyType>("inzu")
  const [bedrooms, setBedrooms] = useState("1")
  const [bathrooms, setBathrooms] = useState("1")
  const [furnished, setFurnished] = useState(false)

  const [province, setProvince] = useState("")
  const [district, setDistrict] = useState("")
  const [sector, setSector] = useState("")

  const [contactPhone, setContactPhone] = useState(true)
  const [phoneNumber, setPhoneNumber] = useState("")
  const [selectedPhoneOption, setSelectedPhoneOption] = useState<"previous" | "new">("previous")
  const [previousNumbers, setPreviousNumbers] = useState<PreviousPhoneOption[]>([])
  const [fetchingPhones, setFetchingPhones] = useState(false)

  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState("")
  const [success, setSuccess] = useState(false)
  const [errorField, setErrorField] = useState<string | null>(null)

  useEffect(() => {
    void loadCategories()
    void loadPreviousPhones()
  }, [])

  useEffect(() => {
    const urls = images.map((file) => URL.createObjectURL(file))
    setPreviewUrls(urls)
    return () => urls.forEach((url) => URL.revokeObjectURL(url))
  }, [images])

  useEffect(() => {
    setActivePreviewIndex((prev) => (prev >= previewUrls.length ? Math.max(0, previewUrls.length - 1) : prev))
  }, [previewUrls.length])

  async function loadCategories() {
    try {
      const { data } = await supabase.from("categories").select("id, name").eq("is_active", true).order("sort_order", { ascending: true })
      setCategories(data || [])
    } catch (err) { console.error("Failed to load categories:", err) }
  }

  async function loadPreviousPhones() {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      setFetchingPhones(true)
      const { data: profileData } = await supabase.from("profiles").select("phone_number").eq("id", user.id).single()
      const { data: listingPhones, error } = await supabase.from("listings").select("contact_phone_number, created_at").eq("seller_id", user.id).not("contact_phone_number", "is", null).order("created_at", { ascending: false })

      const uniqueMap = new Map<string, string>()
      if (profileData?.phone_number) {
        const cleaned = profileData.phone_number.trim()
        if (cleaned) uniqueMap.set(cleaned, new Date().toISOString())
      }
      if (!error && listingPhones) {
        listingPhones.forEach((item: any) => {
          if (item.contact_phone_number) {
            const cleaned = item.contact_phone_number.trim()
            if (cleaned && !uniqueMap.has(cleaned)) uniqueMap.set(cleaned, item.created_at)
          }
        })
      }
      const uniqueList: PreviousPhoneOption[] = Array.from(uniqueMap.entries()).map(([number, lastUsedAt]) => ({ number, lastUsedAt }))
      setPreviousNumbers(uniqueList)
      if (uniqueList.length > 0) { setPhoneNumber(uniqueList[0].number); setSelectedPhoneOption("previous") }
      else setSelectedPhoneOption("new")
    } catch (err) { console.error("Failed to load phone history:", err) }
    finally { setFetchingPhones(false) }
  }

  function handleImageSelect(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || [])
    if (images.length + files.length > 5) {
      const allowed = Math.max(0, 5 - images.length)
      setImages((prev) => [...prev, ...files.slice(0, allowed)])
      setMessage("Ushobora kugira amafoto atarenze 5 yose hamwe.")
      setSuccess(false)
      e.target.value = ""
      return
    }
    setMessage("")
    setImages((prev) => [...prev, ...files])
    e.target.value = ""
  }

  function removeImage(index: number) { setImages((prev) => prev.filter((_, i) => i !== index)) }

  function validatePhone(phone: string): boolean {
    const cleaned = phone.replace(/[\s\-\(\)]/g, "")
    return /^(?:\+?250|0)?7[2389]\d{7}$/.test(cleaned) || /^\+[1-9]\d{6,14}$/.test(cleaned)
  }

  function normalizePhoneNumber(phone: string): string {
    let cleaned = phone.replace(/[\s\-\(\)]/g, "")
    if (cleaned.startsWith("07") && cleaned.length === 10) cleaned = "+250" + cleaned.slice(1)
    else if (cleaned.startsWith("250") && cleaned.length === 12) cleaned = "+" + cleaned
    return cleaned
  }

  function formatLocation(): string { return [sector, district, province].filter(Boolean).join(", ") }

  const stepStatus = useMemo(() => {
    const isTitleDone = title.trim().length >= 3
    const isCategoryDone = Boolean(categoryId)
    const isPriceDone = price.trim() !== "" && Number(price) > 0
    const isDescriptionDone = description.trim().length >= 10
    const isLocationDone = province.trim().length >= 2
    const isPhoneDone = !contactPhone || (phoneNumber.trim() !== "" && validatePhone(phoneNumber))
    const isImagesDone = images.length > 0
    const isRentalDone =
      listingType !== "rent" ||
      (rentalCategory === "inzu" ? Boolean(propertyType) : true)
    const steps = [
      { key: "title", done: isTitleDone },
      { key: "category", done: isCategoryDone },
      { key: "price", done: isPriceDone && isRentalDone },
      { key: "description", done: isDescriptionDone },
      { key: "location", done: isLocationDone },
      { key: "phone", done: isPhoneDone },
      { key: "images", done: isImagesDone },
    ]
    const completedCount = steps.filter((s) => s.done).length
    const firstIncompleteKey = steps.find((s) => !s.done)?.key ?? "ready"
    return { isTitleDone, isCategoryDone, isPriceDone, isDescriptionDone, isLocationDone, isPhoneDone, isImagesDone, isRentalDone, completedCount, totalSteps: steps.length, firstIncompleteKey, progressPercent: Math.round((completedCount / steps.length) * 100) }
  }, [title, categoryId, price, description, province, contactPhone, phoneNumber, images.length, listingType, propertyType, rentalCategory])

  const stepDoneMap: Record<StepKey, boolean> = {
    title: stepStatus.isTitleDone,
    category: stepStatus.isCategoryDone,
    price: stepStatus.isPriceDone && stepStatus.isRentalDone,
    description: stepStatus.isDescriptionDone,
    location: stepStatus.isLocationDone,
    phone: stepStatus.isPhoneDone,
    images: stepStatus.isImagesDone,
    done: true,
  }

  const handleNext = () => {
    if (stepIndex < STEPS.length - 1) {
      setStepIndex((i) => i + 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handleBack = () => {
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  async function uploadImages(listingId: string, userId: string) {
    if (images.length === 0) return
    for (let i = 0; i < images.length; i++) {
      const image = images[i]
      const extension = image.name.split(".").pop()?.toLowerCase() || "jpg"
      const filePath = `${userId}/${listingId}/${safeUUID()}.${extension}`
      const { error: uploadError } = await supabase.storage.from("listing-images").upload(filePath, image, { cacheControl: "3600", upsert: false, contentType: image.type })
      if (uploadError) { console.error("Upload Error:", uploadError.message); continue }
      const { data: { publicUrl } } = supabase.storage.from("listing-images").getPublicUrl(filePath)
      const { error: imageError } = await supabase.from("listing_images").insert({ listing_id: listingId, image_url: publicUrl, sort_order: i })
      if (imageError) console.error("Image DB Insert Error:", imageError.message)
    }
  }

  async function submitListing() {
    if (submittingRef.current || saving) return
    submittingRef.current = true
    setSaving(true)
    setMessage("")
    setSuccess(false)
    setErrorField(null)

    window.scrollTo({ top: 0, behavior: "smooth" })

    try {
      if (!title.trim()) { setMessage("Andika izina ry'ikintu."); setErrorField("title"); setStepIndex(0); return }
      if (!categoryId) { setMessage("Hitamo category."); setErrorField("category"); setStepIndex(1); return }
      if (!province.trim()) { setMessage("Andika Province."); setErrorField("province"); setStepIndex(4); return }
      if (listingType === "rent" && rentalCategory === "inzu" && !propertyType) {
        setMessage("Hitamo ubwoko bw'inzu (Icyumba, Aparitama cyangwa Inzu).")
        setErrorField("price")
        setStepIndex(2)
        return
      }
      if (contactPhone) {
        if (!phoneNumber.trim()) { setMessage("Shyiramo nimero ya telefoni."); setErrorField("phone"); setStepIndex(5); return }
        if (!validatePhone(phoneNumber)) { setMessage("Nimero wanditse ntabwo yemewe (+250 cyangwa 07...)."); setErrorField("phone"); setStepIndex(5); return }
      }
      if (!termsAccepted) { setMessage("Ugomba kwemera amabwiriza mbere yo kohereza."); return }

      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { navigate("/login"); return }

      const { data: location, error: locationError } = await supabase.from("locations").insert({
        province: province.trim(),
        district: district.trim() || null,
        sector: sector.trim() || null,
      }).select().single()
      if (locationError) throw locationError

      const finalNormalizedPhone = contactPhone && phoneNumber.trim() ? normalizePhoneNumber(phoneNumber.trim()) : null
      const parsedPrice: number | null = price.trim() !== "" ? Number(price) : null

      const isRent = listingType === "rent"
      const isHouseRent = isRent && rentalCategory === "inzu"

      const { data: newListing, error: listingError } = await supabase.from("listings").insert({
        seller_id: user.id,
        title: title.trim(),
        category_id: categoryId,
        location_id: location.id,
        description: description.trim() || null,
        price: parsedPrice,
        listing_type: listingType,
        condition,
        contact_phone: contactPhone,
        contact_phone_number: finalNormalizedPhone,
        contact_chat: true,
        status: "active",
        rental_category: isRent ? rentalCategory : null,
        property_type: isHouseRent ? propertyType : null,
        bedrooms: isHouseRent ? (bedrooms === "6+" ? 6 : Number(bedrooms) || null) : null,
        bathrooms: isHouseRent ? (bathrooms === "4+" ? 4 : Number(bathrooms) || null) : null,
        furnished: isHouseRent ? furnished : false,
      }).select("id").single()
      if (listingError) throw listingError

      await uploadImages(newListing.id, user.id)
      setSuccess(true)
      setMessage("Byageze ku Isoko! 🎉 Turimo kukujyana...")
      window.scrollTo({ top: 0, behavior: "smooth" })
      setTimeout(() => navigate("/home"), 2200)
    } catch (err: unknown) {
      console.error("Submit error:", err)
      setSuccess(false)
      setMessage("Habaye ikibazo mu gushyiraho icyugurishwa. Ongera ugerageze.")
    } finally {
      setSaving(false)
      submittingRef.current = false
    }
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault()
    void submitListing()
  }

  const selectedCategoryName = categories.find((c) => c.id === categoryId)?.name
  const conditionLabelMap: Record<string, string> = { new: "Bishya", used: "Byakoreshejwe", refurbished: "Byavuguruwe" }
  const propertyTypeLabel = PROPERTY_TYPES.find((p) => p.value === propertyType)?.label || "Inzu"

  const previewRentalLabel = listingType === "rent"
    ? (rentalCategory === "inzu" ? propertyTypeLabel : RENTAL_LABEL[rentalCategory])
    : "Kugurisha"

  const previewCard = (
    <div className="overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white shadow-[0_30px_80px_-25px_rgba(16,36,54,0.28)] dark:border-white/10 dark:bg-slate-900">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
        {previewUrls.length > 0 ? (
          <img src={previewUrls[activePreviewIndex]} alt={title || "Preview"} className="h-full w-full object-cover transition-all duration-500" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/60 text-slate-400 shadow-inner dark:bg-white/5"><Icon.Image className="w-8 h-8" /></div>
            <p className="mt-3 text-xs font-extrabold text-slate-500 dark:text-slate-400">Ifoto y'ikintu izagaragara hano</p>
          </div>
        )}
        <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full bg-black/60 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white backdrop-blur-md">{selectedCategoryName || "Icyiciro"}</span>
          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-[#0F172A]/85 px-2.5 py-1 text-[10px] font-extrabold text-white backdrop-blur-md">
              {listingType === "rent" ? `Gukodesha · ${previewRentalLabel}` : "Kugurisha"}
            </span>
            <span className="rounded-full bg-[#569ab5] px-2.5 py-1 text-[10px] font-black text-white shadow-sm">{conditionLabelMap[condition] || "Used"}</span>
          </div>
        </div>
        {previewUrls.length > 0 && <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">{activePreviewIndex + 1} / {previewUrls.length}</span>}
      </div>
      {previewUrls.length > 1 && (
        <div className="flex gap-2 border-b border-slate-100 bg-slate-50/70 px-4 py-2.5 dark:border-white/5 dark:bg-white/[0.02]">
          {previewUrls.map((url, idx) => (
            <button key={idx} type="button" onClick={() => setActivePreviewIndex(idx)} className={`h-11 w-11 overflow-hidden rounded-xl border-2 transition-all ${activePreviewIndex === idx ? "scale-105 border-[#569ab5] shadow-sm" : "border-transparent opacity-60 hover:opacity-100"}`}>
              <img src={url} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
      <div className="p-6">
        <h2 className="text-lg font-black leading-snug text-slate-900 dark:text-white">{title.trim() || "Izina ry'ikintu ugurisha..."}</h2>
        <div className="mt-2.5 flex flex-wrap items-baseline gap-2">
          <span className="text-2xl font-black tracking-tight text-[#569ab5]">{price && Number(price) > 0 ? `${Number(price).toLocaleString()} FRW` : "0 FRW"}</span>
          {listingType === "rent" && <span className="text-xs font-bold text-slate-400">/ ukwezi</span>}
        </div>

        {listingType === "rent" && rentalCategory === "inzu" && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-extrabold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
              <Icon.Bed className="w-3 h-3" />{bedrooms} {bedrooms === "1" ? "icyumba" : "ibyumba"}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-extrabold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
              <Icon.Bath className="w-3 h-3" />{bathrooms} ubwiherero
            </span>
            {furnished && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-extrabold text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400">
                <Icon.Sofa className="w-3 h-3" />Ifite ibikoresho
              </span>
            )}
          </div>
        )}

        <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400"><Icon.Pin className="w-3.5 h-3.5 text-[#569ab5]" /><span>{formatLocation() || "Kigali, Rwanda"}</span></div>
        <p className="mt-3.5 line-clamp-3 rounded-2xl bg-slate-50 p-3.5 text-xs font-medium leading-relaxed text-slate-600 dark:bg-white/[0.04] dark:text-slate-300">{description.trim() || "Ibisobanuro by'ikintu cyawe bizagaragara hano..."}</p>
        <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-white/10">
          <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] py-2.5 text-xs font-extrabold text-white dark:bg-white/10"><Icon.Chat className="w-3.5 h-3.5" /><span>Andikira</span></div>
          <div className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold ${contactPhone && phoneNumber.trim() ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-slate-100 text-slate-400 dark:bg-white/[0.04]"}`}>
            <Icon.Phone className="w-3.5 h-3.5" /><span className="truncate">{contactPhone && phoneNumber.trim() ? phoneNumber.trim() : "Nta telefoni"}</span>
          </div>
        </div>
      </div>
    </div>
  )

  /* ---------- TERMS GATE (LEGAL WARNING) ---------- */
  if (!termsAccepted) {
    return (
      <main className="relative flex min-h-screen items-center justify-center bg-slate-50 p-4 text-[#0F172A] dark:bg-[#060f19] dark:text-slate-100">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-orange-500/5 blur-[120px] dark:bg-orange-500/[0.05]" />
        </div>

        <div className="relative z-10 w-full max-w-xl rounded-[1.5rem] border border-slate-200/60 bg-white/95 p-5 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/95 sm:p-7">
          
          <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400">
              <Icon.Warning className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">Amabwiriza & Amategeko</h2>
              <p className="text-xs font-bold text-orange-600 dark:text-orange-400">Ugomba kuyasoma mbere yo gukomeza</p>
            </div>
          </div>

          <div className="max-h-[40vh] space-y-4 overflow-y-auto pr-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 custom-scrollbar">
            <section>
              <h3 className="mb-1 font-black text-slate-900 dark:text-white">01. Kwiyandikisha n'ubushobozi</h3>
              <p>Kugira ngo ugurishe cyangwa ugure binyuze kuri KUGURISHA.COM, ugomba kuba ufite nibura imyaka 18 y'amavuko kandi ukagurisha ikintu uzi neza ko ari icyawe.</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-orange-500">
                <li>Ugomba gutanga amakuru y'ukuri igihe wiyandikisha.</li>
                <li>Ugomba kugumana ibanga ry'ijambo banga (password) yawe.</li>
                <li>Konti imwe ni iy'umuntu umwe.</li>
              </ul>
            </section>
            <section>
              <h3 className="mb-1 font-black text-slate-900 dark:text-white">02. Ibicuruzwa byemewe</h3>
              <p>Kuri KUGURISHA.COM hashobora gushyirwaho ibicuruzwa byemewe n'amategeko y'u Rwanda. Ibicuruzwa bikurikira ntibyemewe:</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-orange-500">
                <li>Intwaro, ibisasu, cyangwa ibikoresho by'urugamba.</li>
                <li>Ibiyobyabwenge n'ibikoresho byabyo.</li>
                <li>Ibinyabuzima cyangwa ibice byabyo bidafite uruhushya.</li>
              </ul>
            </section>
            <section>
              <h3 className="mb-1 font-black text-slate-900 dark:text-white">03. Ingwate n'ubwishingizi</h3>
              <p>KUGURISHA.COM ni isoko rihuza abagurisha n'abagura. Ntitwishingira ubwiza cyangwa ukuri kw'ibicuruzwa byatanzwe n'umugurisha.</p>
            </section>
            <section>
              <h3 className="mb-1 font-black text-slate-900 dark:text-white">04. Ubwishyu</h3>
              <p>Ubwishyu bw'ibicuruzwa bukorwa hagati y'umugura n'umugurisha. Niba ubwishyu bukorwa binyuze ku buryo bwemewe, amategeko azagaragazwa mbere yo kwemeza.</p>
            </section>
            <section>
              <h3 className="mb-1 font-black text-slate-900 dark:text-white">05. Ihohoterwa n'ibyaha</h3>
              <p>Birabujijwe gukoresha uru rubuga mu: gushyiraho ibicuruzwa bitemewe, guhohotera abandi, kugerageza gusahura sisitemu, cyangwa kohereza spam.</p>
            </section>
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-orange-200 bg-orange-50/50 p-3 transition hover:border-orange-400 dark:border-orange-500/30 dark:bg-orange-500/10">
            <input
              type="checkbox"
              checked={termsChecked}
              onChange={(e) => setTermsChecked(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-orange-500"
            />
            <span className="text-xs font-bold leading-relaxed text-slate-700 dark:text-slate-300">
              Ndasomye kandi nemera <span className="text-orange-600 dark:text-orange-400 underline">Amabwiriza yo gukoresha</span> agenga urubuga rwa KUGURISHA.COM, ndetse n'amategeko y'u Rwanda agenga ubucuruzi.
            </span>
          </label>

          <button
            type="button"
            disabled={!termsChecked}
            onClick={() => setTermsAccepted(true)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 py-3 text-sm font-black text-white shadow-lg transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon.Check className="w-4 h-4" />
            Emeza & Tangira
          </button>
        </div>
      </main>
    )
  }

  /* ---------- WIZARD (CENTERED) ---------- */
  const currentStep = STEPS[stepIndex]
  const isLastStep = stepIndex === STEPS.length - 1

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-slate-50 p-4 text-[#0F172A] dark:bg-[#060f19] dark:text-slate-100">
      {/* Background Blur Effect */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#569ab5]/10 blur-[120px] dark:bg-[#569ab5]/[0.08]" />
        <div className="absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[120px] dark:bg-emerald-500/[0.06]" />
      </div>

      {/* Floating Top Header */}
      <div className="absolute top-4 left-4 z-20 sm:top-6 sm:left-6">
        <Link to="/dashboard" className="group inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1.5 text-[11px] font-extrabold text-slate-600 shadow-sm backdrop-blur-md transition-all hover:border-[#569ab5] hover:text-[#569ab5] dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300">
          <Icon.ArrowLeft className="w-3 h-3 transition-transform group-hover:-translate-x-0.5" />
          <span>Dashboard</span>
        </Link>
      </div>

      {/* Toast */}
      {message && (
        <div className="fixed top-4 left-1/2 z-[60] w-full max-w-sm -translate-x-1/2 px-4">
          <div className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-xs font-bold shadow-2xl ${success ? "border-emerald-400 bg-emerald-500 text-white" : "border-rose-400 bg-rose-500 text-white"}`}>
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/25 text-white">
                {success ? <Icon.Check className="w-3.5 h-3.5" /> : <Icon.Alert className="w-3.5 h-3.5" />}
              </span>
              <span className="min-w-0 break-words">{message}</span>
            </div>
            <button type="button" onClick={() => setMessage("")} className="shrink-0 rounded-full p-1 text-white/90 transition hover:bg-white/20" aria-label="Funga">
              <Icon.Close className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Centered Wizard Container */}
      <div className="relative z-10 w-full max-w-md mt-10">
        {/* Progress Bar & Header */}
        <div className="mb-4 text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#569ab5]">
              {currentStep?.label}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-center gap-1">
            {STEPS.map((s, i) => (
              <span key={s.key} className={`h-1 rounded-full transition-all duration-300 ${i === stepIndex ? "w-6 bg-[#569ab5]" : i < stepIndex ? "w-3 bg-emerald-500" : "w-1.5 bg-slate-300 dark:bg-white/20"}`} />
            ))}
          </div>
          <p className="mt-1.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
            Intambwe {stepIndex + 1} kuri {STEPS.length}
          </p>
        </div>

        {/* Glassmorphism Card */}
        <form ref={formRef} onSubmit={handleFormSubmit} noValidate className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/90 p-4 shadow-[0_20px_60px_-15px_rgba(16,36,54,0.1)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/90 sm:p-6">
          
          <div className="min-h-[260px]">
            {/* 1. TITLE */}
            {stepIndex === 0 && (
              <StepCard icon={Icon.Pencil} title="Izina ry'ikintu" done={stepStatus.isTitleDone} error={errorField === "title"}>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => { setTitle(e.target.value); if (errorField === "title") setErrorField(null) }}
                  maxLength={80}
                  autoFocus
                  placeholder="Urugero: iPhone, inzu yo kubamo..."
                  className={inputClass}
                />
                <div className="mt-1 flex justify-end">
                  <span className={`text-[9px] font-bold ${title.length > 70 ? "text-amber-500" : "text-slate-400"}`}>{title.length}/80</span>
                </div>
              </StepCard>
            )}

            {/* 2. CATEGORY */}
            {stepIndex === 1 && (
              <StepCard icon={Icon.Grid} title="Icyiciro" done={stepStatus.isCategoryDone} error={errorField === "category"}>
                <div className="relative">
                  <select
                    value={categoryId}
                    onChange={(e) => { setCategoryId(e.target.value); if (errorField === "category") setErrorField(null) }}
                    className={`${inputClass} appearance-none pr-8`}
                  >
                    <option value="">Hitamo ubwoko...</option>
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"><Icon.ChevronDown className="w-3.5 h-3.5" /></span>
                </div>
              </StepCard>
            )}

            {/* 3. PRICE + TYPE + RENTAL */}
            {stepIndex === 2 && (
              <StepCard icon={Icon.Tag} title="Igiciro n'Ubwoko" done={stepStatus.isPriceDone && stepStatus.isRentalDone} error={errorField === "price"}>
                <div className="mb-3 grid grid-cols-2 gap-2">
                  {[{ value: "sale", label: "Kugurisha", icon: Icon.Tag }, { value: "rent", label: "Gukodesha", icon: Icon.Clock }].map((item) => {
                    const active = listingType === item.value
                    const ItemIcon = item.icon
                    return (
                      <button key={item.value} type="button" onClick={() => { setListingType(item.value); if (item.value === "sale") setFurnished(false); if (errorField === "price") setErrorField(null) }} className={`flex items-center justify-center gap-1.5 rounded-lg border py-1.5 text-[11px] font-black transition-all ${active ? "border-[#0F172A] bg-[#0F172A] text-white shadow-sm dark:border-[#569ab5] dark:bg-[#569ab5]" : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]"}`}>
                        <ItemIcon className="w-3 h-3" />{item.label}
                      </button>
                    )
                  })}
                </div>

                {listingType === "rent" && (
                  <div className="mb-3 space-y-2 rounded-lg border border-[#569ab5]/25 bg-[#569ab5]/[0.04] p-2.5 dark:border-[#569ab5]/30 dark:bg-[#569ab5]/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <span className="flex h-4 w-4 items-center justify-center rounded bg-[#569ab5] text-white"><Icon.Home className="w-2.5 h-2.5" /></span>
                      <p className="text-[9px] font-black uppercase tracking-wider text-[#569ab5]">Ubwoko bw'ikintu ukodesha</p>
                    </div>

                    <div className="grid grid-cols-4 gap-1.5">
                      {RENTAL_CATEGORIES.map((item) => {
                        const active = rentalCategory === item.value
                        const ItemIcon = item.icon
                        return (
                          <button key={item.value} type="button" onClick={() => { setRentalCategory(item.value); if (errorField === "price") setErrorField(null) }} className={`flex flex-col items-center gap-1 rounded-md border px-1 py-1 text-[8px] font-black transition-all ${active ? "border-[#569ab5] bg-[#569ab5] text-white shadow-sm" : "border-slate-200 bg-white text-slate-600 hover:border-[#569ab5]/40 hover:bg-[#569ab5]/5 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]"}`}>
                            <ItemIcon className="w-3 h-3" />{item.label}
                          </button>
                        )
                      })}
                    </div>

                    {rentalCategory === "inzu" && (
                      <>
                        <p className="text-[8px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Ubwoko bw'inzu</p>
                        <div className="grid grid-cols-3 gap-1.5">
                          {PROPERTY_TYPES.map((item) => {
                            const active = propertyType === item.value
                            const ItemIcon = item.icon
                            return (
                              <button key={item.value} type="button" onClick={() => { setPropertyType(item.value); if (errorField === "price") setErrorField(null) }} className={`flex flex-col items-center gap-1 rounded-md border px-1.5 py-1.5 text-[9px] font-black transition-all ${active ? "border-[#569ab5] bg-[#569ab5] text-white shadow-sm" : "border-slate-200 bg-white text-slate-600 hover:border-[#569ab5]/40 hover:bg-[#569ab5]/5 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]"}`}>
                                <ItemIcon className="w-3 h-3" />{item.label}
                              </button>
                            )
                          })}
                        </div>

                        <div className="grid grid-cols-3 gap-1.5">
                          <div>
                            <label className="mb-1 block text-[8px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Ibyumba</label>
                            <div className="relative">
                              <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} className={`${inputClass} appearance-none px-1.5 py-1 pr-5 text-[10px]`}>
                                {BEDROOM_OPTIONS.map((n) => <option key={n} value={n}>{n}</option>)}
                              </select>
                              <span className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-slate-400"><Icon.ChevronDown className="w-2.5 h-2.5" /></span>
                            </div>
                          </div>
                          <div>
                            <label className="mb-1 block text-[8px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Ubwiherero</label>
                            <div className="relative">
                              <select value={bathrooms} onChange={(e) => setBathrooms(e.target.value)} className={`${inputClass} appearance-none px-1.5 py-1 pr-5 text-[10px]`}>
                                {BATHROOM_OPTIONS.map((n) => <option key={n} value={n}>{n}</option>)}
                              </select>
                              <span className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-slate-400"><Icon.ChevronDown className="w-2.5 h-2.5" /></span>
                            </div>
                          </div>
                          <div>
                            <label className="mb-1 block text-[8px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Ibikoresho?</label>
                            <button type="button" onClick={() => setFurnished((v) => !v)} className={`flex w-full items-center justify-center gap-1 rounded-lg border py-1.5 text-[9px] font-black transition ${furnished ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400"}`}>
                              {furnished ? "Yego" : "Oya"}
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="relative">
                    <input type="number" value={price} onChange={(e) => { setPrice(e.target.value); if (errorField === "price") setErrorField(null) }} min="0" inputMode="numeric" placeholder={listingType === "rent" ? "Igiciro ku kwezi" : "Igiciro"} className={`${inputClass} pr-10`} />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-black text-slate-400">FRW</span>
                  </div>
                  <div className="relative">
                    <select value={condition} onChange={(e) => setCondition(e.target.value)} className={`${inputClass} appearance-none pr-8`}>
                      <option value="new">Bishya</option>
                      <option value="used">Byakoreshejwe</option>
                      <option value="refurbished">Byavuguruwe</option>
                    </select>
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"><Icon.ChevronDown className="w-3.5 h-3.5" /></span>
                  </div>
                </div>
              </StepCard>
            )}

            {/* 4. DESCRIPTION */}
            {stepIndex === 3 && (
              <StepCard icon={Icon.Document} title="Ibisobanuro birambuye" done={stepStatus.isDescriptionDone} error={false}>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} maxLength={800} placeholder={listingType === "rent" && rentalCategory === "inzu" ? "Sobanura inzu: ibice byayo, ibikoresho biyirimo, amazi, umuriro..." : "Sobanura neza ikintu cyawe, ingano, imimerere n'ibindi..."} className={`${inputClass} min-h-[90px] resize-none font-semibold`} />
                <div className="mt-1 flex justify-end"><span className={`text-[9px] font-bold ${description.length > 700 ? "text-amber-500" : "text-slate-400"}`}>{description.length}/800</span></div>
              </StepCard>
            )}

            {/* 5. LOCATION */}
            {stepIndex === 4 && (
              <StepCard icon={Icon.Pin} title="Aho giherereye" done={stepStatus.isLocationDone} error={errorField === "province"}>
                <div className="grid gap-2 sm:grid-cols-3">
                  <input value={province} onChange={(e) => { setProvince(e.target.value); if (errorField === "province") setErrorField(null) }} placeholder="Intara" className={inputClass} />
                  <input value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="Akarere" className={inputClass} />
                  <input value={sector} onChange={(e) => setSector(e.target.value)} placeholder="Umurenge" className={inputClass} />
                </div>
              </StepCard>
            )}

            {/* 6. PHONE */}
            {stepIndex === 5 && (
              <StepCard icon={Icon.Phone} title="Nimero ya Telefoni" done={stepStatus.isPhoneDone} error={errorField === "phone"}>
                <label className="mb-2 inline-flex cursor-pointer items-center gap-2">
                  <input type="checkbox" checked={contactPhone} onChange={(e) => setContactPhone(e.target.checked)} className="peer sr-only" />
                  <div className="relative h-4 w-7 rounded-full bg-slate-300 transition-colors after:absolute after:left-[2px] after:top-[2px] after:h-3 after:w-3 after:rounded-full after:bg-white after:shadow-sm after:transition-all peer-checked:bg-emerald-500 peer-checked:after:translate-x-3 dark:bg-white/15" />
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">Erekana nimero ya telefoni</span>
                </label>

                {contactPhone && (
                  <div className="space-y-2">
                    {fetchingPhones ? (
                      <p className="flex items-center gap-2 text-[10px] font-semibold text-slate-400"><span className="h-2.5 w-2.5 animate-spin rounded-full border-2 border-slate-400 border-t-transparent" />Turimo gushaka nimero zawe...</p>
                    ) : previousNumbers.length > 0 ? (
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap gap-1.5">
                          <button type="button" onClick={() => { setSelectedPhoneOption("previous"); setPhoneNumber(previousNumbers[0].number) }} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[9px] font-bold transition ${selectedPhoneOption === "previous" ? "bg-[#0F172A] text-white shadow-sm dark:bg-white/15" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/[0.08]"}`}><Icon.Clock className="w-2.5 h-2.5" />Nimero ya mbere</button>
                          <button type="button" onClick={() => { setSelectedPhoneOption("new"); setPhoneNumber("") }} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[9px] font-bold transition ${selectedPhoneOption === "new" ? "bg-[#0F172A] text-white shadow-sm dark:bg-white/15" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/[0.08]"}`}><Icon.Plus className="w-2.5 h-2.5" />Nimero nshya</button>
                        </div>
                        {selectedPhoneOption === "previous" && (
                          <div className="relative">
                            <select value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className={`${inputClass} appearance-none pr-8`}>
                              {previousNumbers.map((item, idx) => <option key={idx} value={item.number}>{item.number} {idx === 0 ? "(Iyaherukaga)" : ""}</option>)}
                            </select>
                            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"><Icon.ChevronDown className="w-3.5 h-3.5" /></span>
                          </div>
                        )}
                      </div>
                    ) : null}
                    {(selectedPhoneOption === "new" || previousNumbers.length === 0) && (
                      <input type="tel" value={phoneNumber} onChange={(e) => { setPhoneNumber(e.target.value); if (errorField === "phone") setErrorField(null) }} inputMode="tel" autoComplete="tel" placeholder="Urugero: 0788000000 cyangwa +250788000000" className={inputClass} />
                    )}
                  </div>
                )}
              </StepCard>
            )}

            {/* 7. IMAGES */}
            {stepIndex === 6 && (
              <StepCard icon={Icon.Camera} title="Amafoto" done={stepStatus.isImagesDone} error={false} extra={<span className="font-bold text-slate-400 text-[10px]">({images.length}/5)</span>}>
                {images.length === 0 && (
                  <label className="group/drop relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-gradient-to-br from-slate-50 to-white p-4 text-center transition-all duration-300 hover:border-[#569ab5] sm:p-6">
                    <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#569ab5]/10 blur-3xl" />
                    <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#569ab5] to-[#3d7d96] text-white shadow-lg"><Icon.Camera className="h-5 w-5" /></span>
                    <span className="relative mt-2 text-xs font-black text-slate-900 dark:text-white">Kanda ushyiremo amafoto</span>
                    <span className="relative mt-0.5 max-w-xs text-[9px] font-medium leading-relaxed text-slate-500 dark:text-slate-400">Ifoto ya mbere ni yo igaragara imbere ku isoko · Kugera kuri 5</span>
                    <input type="file" accept="image/*" multiple onChange={handleImageSelect} className="hidden" />
                  </label>
                )}

                {images.length > 0 && (
                  <div className="space-y-2">
                    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-slate-800">
                      <div className="relative aspect-[16/10] w-full">
                        <img src={previewUrls[0]} alt="Ifoto y'ibanze" className="h-full w-full object-cover" />
                        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#569ab5] px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-white shadow-sm"><Icon.Sparkles className="h-2.5 w-2.5" />Ifoto y'ibanze</span>
                        <button type="button" onClick={() => removeImage(0)} className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white hover:bg-rose-600" aria-label="Siba"><Icon.Trash className="h-3.5 w-3.5" /></button>
                        <label className="absolute bottom-2 right-2 inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-black uppercase tracking-wide text-slate-800 shadow-sm dark:bg-slate-900/95 dark:text-slate-100"><Icon.Camera className="h-2.5 w-2.5" />Hindura<input type="file" accept="image/*" multiple onChange={handleImageSelect} className="hidden" /></label>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5 sm:gap-2">
                      {previewUrls.slice(1).map((url, idx) => {
                        const realIndex = idx + 1
                        return (
                          <div key={realIndex} className="group/img relative aspect-square overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-slate-800">
                            <img src={url} alt={`Ifoto ${realIndex + 1}`} className="h-full w-full object-cover" />
                            <span className="absolute left-1 top-1 rounded-full bg-black/55 px-1 py-0.5 text-[8px] font-black text-white">{realIndex + 1}</span>
                            <button type="button" onClick={() => removeImage(realIndex)} className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-black/55 text-white hover:bg-rose-600" aria-label={`Siba ${realIndex + 1}`}><Icon.Trash className="h-2.5 w-2.5" /></button>
                          </div>
                        )
                      })}
                      {images.length < 5 && (
                        <label className="relative flex aspect-square cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-gradient-to-br from-slate-50 to-white hover:border-[#569ab5]">
                          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#569ab5]/10 text-[#569ab5]"><Icon.Plus className="h-3 w-3" /></span>
                          <span className="mt-0.5 text-[8px] font-black uppercase tracking-wider text-slate-500">Ongeraho</span>
                          <input type="file" accept="image/*" multiple onChange={handleImageSelect} className="hidden" />
                        </label>
                      )}
                    </div>
                  </div>
                )}
              </StepCard>
            )}
          </div>

          {/* Wizard Actions */}
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-white/10">
            {stepIndex > 0 ? (
              <button type="button" onClick={handleBack} className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-black text-slate-600 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]">
                <Icon.ArrowLeft className="w-3 h-3" /> Inyuma
              </button>
            ) : (
              <div />
            )}

            {isLastStep ? (
              <SubmitButton saving={saving} onClick={submitListing} />
            ) : (
              <button
                type="button"
                onClick={handleNext}
                disabled={!stepDoneMap[currentStep.key] && !(currentStep.key === "phone" && !contactPhone)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#569ab5] px-5 py-2 text-xs font-black text-white shadow-sm transition hover:bg-[#46839b] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Komeza <Icon.ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </form>

        {/* Desktop Preview (Hidden on mobile) */}
        <div className="mt-6 hidden sm:block">
          {previewCard}
        </div>
      </div>
    </main>
  )
}

/* ---------- SHARED INPUT CLASS ---------- */
const inputClass =
  "w-full rounded-xl border border-slate-200/80 bg-slate-50/50 px-3 py-2 text-xs font-bold text-slate-900 outline-none transition-all placeholder:font-semibold placeholder:text-slate-400 focus:border-[#569ab5] focus:bg-white focus:ring-4 focus:ring-[#569ab5]/10 dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-slate-500"

/* ---------- STEP CARD WRAPPER ---------- */
function StepCard({
  icon: IconComp,
  title,
  done,
  error,
  extra,
  children,
}: {
  icon: React.ComponentType<IconProps>
  title: string
  done: boolean
  error: boolean
  extra?: React.ReactNode
  children: React.ReactNode
}) {
  const cls = error
    ? "border-rose-500 bg-rose-50/60 ring-4 ring-rose-500/15 dark:border-rose-500 dark:bg-rose-500/[0.08]"
    : done
    ? "border-emerald-400/40 bg-gradient-to-br from-emerald-50/60 to-white shadow-[0_10px_40px_-15px_rgba(16,185,129,0.35)] dark:border-emerald-500/30 dark:from-emerald-500/[0.06] dark:to-slate-900"
    : "border-[#569ab5] bg-white shadow-[0_20px_50px_-15px_rgba(86,154,181,0.35)] ring-4 ring-[#569ab5]/10 dark:border-[#569ab5] dark:bg-slate-900"

  return (
    <div className={`animate-[fadeIn_0.25s_ease-out] rounded-xl border p-3.5 transition-all duration-300 sm:p-4 ${cls}`}>
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5">
        <label className="flex items-center gap-1.5 text-xs font-black text-slate-900 dark:text-white">
          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors ${done ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-[#569ab5]/10 text-[#569ab5]"}`}>
            <IconComp className="w-3 h-3" />
          </span>
          {title}
          <span className="text-rose-500">*</span>
          {extra}
        </label>
        {done && (
          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wider text-emerald-600 ring-1 ring-emerald-500/25 dark:text-emerald-400">
            <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-emerald-500 text-white"><Icon.Check className="w-1.5 h-1.5" /></span>
            Byemejwe
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

/* ---------- SUBMIT BUTTON ---------- */
function SubmitButton({ saving, onClick, compact = false }: { saving: boolean; onClick: () => void | Promise<void>; compact?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={saving} aria-busy={saving} className={`group relative overflow-hidden rounded-full bg-[#569ab5] text-center text-xs font-black text-white shadow-lg transition-all duration-300 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 ${compact ? "shrink-0 px-4 py-2" : "px-5 py-2"}`} style={{ touchAction: "manipulation" }}>
      <span className="relative z-10 flex items-center justify-center gap-1.5">
        {saving ? (
          <><span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" /><span>Birikoherezwa...</span></>
        ) : (
          <><Icon.Sparkles className="w-3.5 h-3.5" /><span>Ohereza</span>{!compact && <Icon.ArrowRight className="w-3.5 h-3.5" />}</>
        )}
      </span>
    </button>
  )
}