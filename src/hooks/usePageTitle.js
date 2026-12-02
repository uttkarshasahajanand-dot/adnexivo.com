import { useEffect } from 'react'

export default function usePageTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | Adnexivo` : 'Adnexivo | Search arbitrage, social, monetisation and digital marketing'
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
