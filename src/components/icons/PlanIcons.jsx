import React from 'react'; 

export const PlanIcons = {
  "Plan en Casa": (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="16" width="24" height="18" fill="#E84C89" rx="2" />
      <path d="M20 8L32 16H8L20 8Z" fill="#E84C89" />
      <circle cx="14" cy="22" r="2" fill="white" />
      <circle cx="26" cy="22" r="2" fill="white" />
      <rect x="18" y="27" width="4" height="6" fill="white" />
    </svg>
  ),
  "Plan en Casa + Clínica": (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="14" width="16" height="18" fill="#E84C89" rx="2" />
      <path d="M14 6L24 14H4L14 6Z" fill="#E84C89" />
      <circle cx="11" cy="20" r="1.5" fill="white" />
      <circle cx="18" cy="20" r="1.5" fill="white" />
      <rect x="12" y="24" width="2.5" height="4" fill="white" />
      <rect x="20" y="12" width="14" height="18" fill="#00BCD4" rx="2" />
      <circle cx="25" cy="18" r="2" fill="white" />
      <circle cx="25" cy="24" r="2" fill="white" />
      <path d="M29 18L31 18M27 18L29 18" stroke="white" strokeWidth="1" />
    </svg>
  ),
  "Plan en Casa + Chequeo": (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="16" width="24" height="18" fill="#E84C89" rx="2" />
      <path d="M20 8L32 16H8L20 8Z" fill="#E84C89" />
      <circle cx="14" cy="22" r="2" fill="white" />
      <circle cx="26" cy="22" r="2" fill="white" />
      <path
        d="M20 27C18.5 27 17 28 17 29.5C17 31 18.5 32 20 32C21.5 32 23 31 23 29.5C23 28 21.5 27 20 27Z"
        fill="white"
      />
    </svg>
  ),
  "Plan en Casa + Fitness": (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="16" width="24" height="18" fill="#E84C89" rx="2" />
      <path d="M20 8L32 16H8L20 8Z" fill="#E84C89" />
      <circle cx="14" cy="22" r="1.5" fill="white" />
      <circle cx="26" cy="22" r="1.5" fill="white" />
      <path d="M16 20L18 25L22 23L24 28" stroke="white" strokeWidth="1.5" fill="none" />
    </svg>
  ),
}

export const getPlanIcon = (planName) => {
  const icon = Object.entries(PlanIcons).find(
    ([key]) => planName.includes(key) || key.includes(planName.split("+")[0].trim()),
  )
  return icon ? icon[1] : PlanIcons["Plan en Casa"]
}
