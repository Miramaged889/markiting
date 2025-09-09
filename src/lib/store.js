import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Theme store
export const useThemeStore = create(
  persist(
    set => ({
      theme: 'light',
      toggleTheme: () =>
        set(state => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),
      setTheme: theme => set({ theme }),
    }),
    {
      name: 'theme-storage',
    }
  )
)

// Language store
export const useLanguageStore = create(
  persist(
    set => ({
      language: 'ar',
      toggleLanguage: () =>
        set(state => ({
          language: state.language === 'ar' ? 'en' : 'ar',
        })),
      setLanguage: language => set({ language }),
    }),
    {
      name: 'language-storage',
    }
  )
)

// UI store for modals, loading states, etc.
export const useUIStore = create(set => ({
  // Modal states
  isModalOpen: false,
  modalContent: null,
  modalType: null,

  // Loading states
  isLoading: false,
  loadingMessage: '',

  // Navigation states
  isMobileMenuOpen: false,
  activeSection: 'home',

  // Actions
  openModal: (content, type = 'default') =>
    set({
      isModalOpen: true,
      modalContent: content,
      modalType: type,
    }),

  closeModal: () =>
    set({
      isModalOpen: false,
      modalContent: null,
      modalType: null,
    }),

  setLoading: (isLoading, message = '') =>
    set({
      isLoading,
      loadingMessage: message,
    }),

  toggleMobileMenu: () =>
    set(state => ({
      isMobileMenuOpen: !state.isMobileMenuOpen,
    })),

  closeMobileMenu: () => set({ isMobileMenuOpen: false }),

  setActiveSection: section => set({ activeSection: section }),
}))

// Form store for contact forms, etc.
export const useFormStore = create(set => ({
  // Contact form
  contactForm: {
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
    consent: false,
  },

  // Form states
  isSubmitting: false,
  submitError: null,
  submitSuccess: false,

  // Actions
  updateContactForm: (field, value) =>
    set(state => ({
      contactForm: {
        ...state.contactForm,
        [field]: value,
      },
    })),

  resetContactForm: () =>
    set({
      contactForm: {
        name: '',
        email: '',
        company: '',
        budget: '',
        message: '',
        consent: false,
      },
      submitError: null,
      submitSuccess: false,
    }),

  setSubmitting: isSubmitting => set({ isSubmitting }),

  setSubmitError: error => set({ submitError: error }),

  setSubmitSuccess: success => set({ submitSuccess: success }),
}))
