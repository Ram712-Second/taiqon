import { redirect } from 'next/navigation'

export default function RegisterPage() {
  // Individual enrolment lives on Taiqon Academy now
  redirect('/training')
}
