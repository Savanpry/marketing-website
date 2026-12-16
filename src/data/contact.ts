import { BUSINESS_CONFIG } from '@/data/business'
import { SERVICES_CONTENT } from '@/data/services'

export interface ContactServiceOption {
  id: string
  label: string
  isExclusive?: boolean
}

export interface ProjectInquiryPayload {
  fullName: string
  email: string
  company: string
  services: string[]
  description: string
}

export type InquirySubmissionStatus =
  | 'success'
  | 'unconfigured'
  | 'validation_error'
  | 'rate_limited'
  | 'server_error'
  | 'network_error'

export interface InquirySubmissionResult {
  status: InquirySubmissionStatus
  message: string
}

export const NOT_SURE_YET_ID = 'not-sure-yet'

export const CONTACT_CONTENT = {
  eyebrow: '05 / START A CONVERSATION',
  secondaryLabel: 'GET IN TOUCH',
  headlineLines: [
    { text: "Let's make", muted: false },
    { text: 'something', muted: false },
    { text: 'meaningful.', muted: true },
  ],
  intro:
    "Have a project in mind? Tell us what you're imagining. We'll explore what we can create together.",
  editorialNote:
    'Available for commercial video production, cinematic editing, brand marketing, and social content collaborations.',
  formHeading: 'Tell us about your project.',
  submitLabel: 'SEND PROJECT INQUIRY',
  submittingLabel: 'SENDING INQUIRY...',
  closingStatement: 'Good work starts with a conversation.',
  metadata: 'IDEAS / COLLABORATION / IMPACT',
  serviceOptions: [
    ...SERVICES_CONTENT.services.map((service) => ({
      id: service.id,
      label: service.title,
    })),
    {
      id: NOT_SURE_YET_ID,
      label: 'Not Sure Yet',
      isExclusive: true,
    },
  ] satisfies readonly ContactServiceOption[],
  fields: {
    fullName: {
      label: 'Full Name',
      placeholder: 'Your name',
      requiredError: 'Please enter your full name.',
    },
    email: {
      label: 'Email Address',
      placeholder: 'you@company.com',
      requiredError: 'Please enter your email address.',
      invalidError: 'Please enter a valid email address.',
    },
    company: {
      label: 'Company or Brand',
      optionalTag: 'Optional',
      placeholder: 'Brand or organization name',
    },
    services: {
      legend: 'Services Interested In',
      optionalTag: 'Optional',
    },
    description: {
      label: 'Project Description',
      placeholder: 'Share your goals, creative direction, or what you are looking to create.',
      requiredError: 'Please share a brief description of your project.',
    },
  },
  submission: {
    isConfigured: BUSINESS_CONFIG.readiness.backendConfigured,
    unconfiguredMessage:
      'Inquiry delivery is not yet connected to a live studio endpoint. Your details have been validated and preserved above while backend integration is being finalized.',
    successMessage:
      'Thank you. Your project inquiry has been received, and we will follow up soon.',
    rateLimitedMessage:
      'Too many inquiry attempts right now. Your details are preserved—please wait a moment and try again.',
    validationErrorMessage:
      'Some inquiry details could not be accepted. Please review your entries and try again.',
    serverErrorMessage:
      'We could not deliver your inquiry right now. Your details have been preserved—please try again.',
    networkErrorMessage:
      'Network connection interrupted while sending your inquiry. Your details have been preserved—please try again.',
  },
} as const

export async function submitProjectInquiry(
  payload: ProjectInquiryPayload,
): Promise<InquirySubmissionResult> {
  const endpoint = BUSINESS_CONFIG.inquiry.endpoint
  if (!endpoint) {
    return {
      status: 'unconfigured',
      message: CONTACT_CONTENT.submission.unconfiguredMessage,
    }
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (response.status === 429) {
      return {
        status: 'rate_limited',
        message: CONTACT_CONTENT.submission.rateLimitedMessage,
      }
    }

    if (response.status === 400 || response.status === 422) {
      return {
        status: 'validation_error',
        message: CONTACT_CONTENT.submission.validationErrorMessage,
      }
    }

    if (!response.ok) {
      return {
        status: 'server_error',
        message: CONTACT_CONTENT.submission.serverErrorMessage,
      }
    }

    const data: unknown = await response.json().catch(() => null)
    const isAccepted =
      typeof data === 'object' &&
      data !== null &&
      'ok' in data &&
      (data as { ok: unknown }).ok === true

    if (!isAccepted) {
      return {
        status: 'server_error',
        message: CONTACT_CONTENT.submission.serverErrorMessage,
      }
    }

    return {
      status: 'success',
      message: CONTACT_CONTENT.submission.successMessage,
    }
  } catch {
    return {
      status: 'network_error',
      message: CONTACT_CONTENT.submission.networkErrorMessage,
    }
  }
}
