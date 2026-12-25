// Section links scroll smoothly, unless the visitor asked for less motion.
export default defineNuxtPlugin(() => {
  useRouter().options.scrollBehaviorType = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
})
