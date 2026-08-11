import { memberProfiles } from './memberProfiles'

function toWhatsAppUrl(phone: string, message: string) {
  const digits = phone.replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

const inquiryMessage =
  'Hi dNd! I would like to inquire about your services.'

const ralph = memberProfiles['ralph-punzalan']
const jan = memberProfiles['jan-dela-cruz']

export const contactPeople = [
  {
    id: 'ralph',
    name: 'Ralph Matthew D. Punzalan',
    shortName: 'Ralph',
    role: 'Development Lead',
    focus: 'Websites, apps, UI/UX, and custom systems',
    phone: ralph.phone,
    email: ralph.email,
    whatsappUrl: toWhatsAppUrl(ralph.phone, inquiryMessage),
  },
  {
    id: 'jan',
    name: 'Jan Leianelle Mari P. dela Cruz',
    shortName: 'JL',
    role: 'Research Support Lead',
    focus: 'Papers, editing, formatting, and academic guidance',
    phone: jan.phone,
    email: jan.email,
    whatsappUrl: toWhatsAppUrl(jan.phone, inquiryMessage),
  },
] as const

export const studioEmails = contactPeople.map((person) => ({
  label: person.name,
  role: person.role,
  email: person.email,
}))
