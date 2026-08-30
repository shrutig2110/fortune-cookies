import { useEffect, useState } from 'react'
import './App.css'
import fciLogo from './assets/logo.png'

type Screen =
  | 'employee'
  | 'inspector'
  | 'job-application'
  | 'domains'
  | 'thank-you'

const designationOptions = [
  'Manager',
  'Software Developer',
  'Human Resources',
  'Data Analyst',
  'Researcher',
  'Accountant',
  'Delivery Agent',
]

const ageOptions = [
  '18-30 years',
  '31-40 years',
  '41-50 years',
  '50+ years',
]

const regionOptions = [
  'India',
  'Europe',
  'Africa',
  'Lat- Am',
  'Ctrl- Am'
]

const interestOptions = [
  'Abacus',
  'Art',
  'Book reading',
  'Cycling',
  'Dance',
]

/*
 * Related-interest information currently known from Figma.
 * Empty arrays are placeholders for interests whose
 * related suggestions have not been provided yet.
 */
const relatedInterests: Record<string, string[]> = {
  Abacus: [],
  Art: [],
  'Book reading': [],
  Cycling: [],
  Dance: [
    'Music',
    'Gym',
    'Acting',
    'Photography',
    'Storytelling',
  ],
}

const domainOptions = [
  'amazon.com',
  'icicibank.com',
  'youtube.com',
  'gmail.com',
  'outlook.com',
  'winkimusic.com',
  'airbnb.com',
  'makemytrip.com',
  'linkedin.com',
  'netflix.com',
  'coursera.com',
  'tcs.com',
  'x.com',
  'cnn.com',
]

function InspectorScreen({
  onNext,
}: {
  onNext: () => void
}) {
  return (
    <section className="screen">
      <div className="inspector-card">
        <h1 className="inspector-title">FCI</h1>

        <p className="inspector-text inspector-text-first">
          You are applying for a role of Fortune Cookie Inspector (FCI). FCI
          inspects the quality of the fortune cookie and the fortune inside it.
        </p>

        <p className="inspector-text inspector-text-second">
          You have just graduated from your culinary bakery education. You are
          looking for a job and applied to a re-knowned Fortune Cookie Factory.
        </p>

        <button
          type="button"
          className="next-button"
          onClick={onNext}
        >
          <span>Next</span>
        </button>
      </div>
    </section>
  )
}

function JobApplicationScreen({
  onNext,
}: {
  onNext: () => void
}) {
  const [age, setAge] = useState('')
  const [region, setRegion] = useState('')
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])

  const [isRegionOpen, setIsRegionOpen] = useState(false)
  const [isInterestsOpen, setIsInterestsOpen] = useState(false)

  const addInterest = (interest: string) => {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current
        : [...current, interest],
    )
  }

  const removeInterest = (interest: string) => {
    setSelectedInterests((current) =>
      current.filter((item) => item !== interest),
    )
  }

  const relatedSuggestions = Array.from(
    new Set(
      selectedInterests.flatMap(
        (interest) => relatedInterests[interest] ?? [],
      ),
    ),
  ).filter(
    (interest) => !selectedInterests.includes(interest),
  )

  const isComplete =
    Boolean(age) &&
    Boolean(region) &&
    selectedInterests.length > 0

  return (
    <section className="screen">
      <div className="job-application-card">
        {/* =====================================================
            Title
            ===================================================== */}

        <h1 className="job-title">Job Application</h1>

        {/* =====================================================
            Description
            ===================================================== */}

        <p className="job-description">
          Kindly fill your details to proceed with the application
        </p>

        {/* =====================================================
            Age
            ===================================================== */}

        <div className="age-field">
          <label className="job-field-label">Age*</label>

          <div className="age-options">
            {ageOptions.map((option, index) => (
              <label
                key={option}
                className={`age-option age-option-${index}`}
              >
                <input
                  type="radio"
                  name="age"
                  value={option}
                  checked={age === option}
                  onChange={() => setAge(option)}
                />

                <span
                  className="custom-radio"
                  aria-hidden="true"
                />

                <span className="age-label">
                  {option}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* =====================================================
            Region
            ===================================================== */}

        <div className="region-field">
          <label className="job-field-label">Region*</label>

          <div className="job-dropdown region-dropdown">
            <button
              type="button"
              className="job-dropdown-trigger"
              onClick={() => {
                setIsRegionOpen((open) => !open)
                setIsInterestsOpen(false)
              }}
              aria-expanded={isRegionOpen}
              aria-haspopup="listbox"
            >
              <span
                className="job-search-icon"
                aria-hidden="true"
              />

              <span
                className={
                  region
                    ? 'job-dropdown-value selected'
                    : 'job-dropdown-value placeholder'
                }
              >
                {region || 'Choose from options'}
              </span>

              <span
                className={`job-chevron ${
                  isRegionOpen ? 'open' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {isRegionOpen && (
            <div
              className="region-menu"
              role="listbox"
            >
              {regionOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`region-option ${
                    region === option ? 'selected' : ''
                  }`}
                  onClick={() => {
                    setRegion(option)
                    setIsRegionOpen(false)
                  }}
                  role="option"
                  aria-selected={region === option}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* =====================================================
            Interests
            ===================================================== */}

        <div className="interests-field">
          <label className="job-field-label">Interests*</label>

          <div className="interest-control">
            <div className="interest-trigger-wrapper">
              <button
                type="button"
                className="job-dropdown-trigger interest-trigger"
                onClick={() => {
                  setIsInterestsOpen((open) => !open)
                  setIsRegionOpen(false)
                }}
                aria-expanded={isInterestsOpen}
                aria-haspopup="listbox"
              >
                <span
                  className="job-search-icon"
                  aria-hidden="true"
                />

                <div className="selected-interest-tags">
                  {selectedInterests.map((interest) => (
                    <span
                      key={interest}
                      className="selected-interest-tag"
                    >
                      <span>{interest}</span>

                      <span
                        className="remove-interest"
                        role="button"
                        tabIndex={0}
                        aria-label={`Remove ${interest}`}
                        onClick={(event) => {
                          event.stopPropagation()
                          removeInterest(interest)
                        }}
                        onKeyDown={(event) => {
                          if (
                            event.key === 'Enter' ||
                            event.key === ' '
                          ) {
                            event.preventDefault()
                            event.stopPropagation()
                            removeInterest(interest)
                          }
                        }}
                      >
                        ×
                      </span>
                    </span>
                  ))}

                  {selectedInterests.length === 0 && (
                    <span className="job-dropdown-value placeholder">
                      Choose from options
                    </span>
                  )}

                  {selectedInterests.length > 0 && (
                    <span className="add-more-text">
                      Add more
                    </span>
                  )}
                </div>

                <span
                  className={`job-chevron ${
                    isInterestsOpen ? 'open' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {isInterestsOpen && (
              <div className="interest-selection-panel">
                {interestOptions.map((interest) => {
                  const selected =
                    selectedInterests.includes(interest)

                  return (
                    <button
                      key={interest}
                      type="button"
                      className={`interest-choice ${
                        selected ? 'selected' : ''
                      }`}
                      onClick={() => {
                        if (selected) {
                          removeInterest(interest)
                        } else {
                          addInterest(interest)
                        }
                      }}
                    >
                      <span>{interest}</span>

                      <span className="interest-choice-action">
                        {selected ? '−' : '+'}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}

            {selectedInterests.length > 0 &&
              relatedSuggestions.length > 0 && (
                <div className="related-panel">
                  <div className="related-title">
                    Related
                  </div>

                  <div className="related-options">
                    {relatedSuggestions.map((interest) => (
                      <button
                        key={interest}
                        type="button"
                        className="related-option"
                        onClick={() => addInterest(interest)}
                      >
                        <span>{interest}</span>
                        <span>+</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </div>

        {/* =====================================================
            FCI Logo
            ===================================================== */}

        <img
          src={fciLogo}
          alt="Fortune Cookie Inspector"
          className="fci-logo"
        />

        {/* =====================================================
            Next
            ===================================================== */}

        <button
          type="button"
          className={`job-next-button ${
            isComplete ? 'enabled' : ''
          }`}
          disabled={!isComplete}
          onClick={onNext}
        >
          <span>Next</span>
        </button>
      </div>
    </section>
  )
}

function DomainSelectionScreen({
  onNext,
}: {
  onNext: () => void
}) {
  const [selectedDomains, setSelectedDomains] =
    useState<string[]>([])

  const toggleDomain = (domain: string) => {
    setSelectedDomains((current) =>
      current.includes(domain)
        ? current.filter((item) => item !== domain)
        : [...current, domain],
    )
  }

  const isComplete = selectedDomains.length >= 5

  return (
    <section className="screen">
      <div className="domain-selection-card">
        {/* =====================================================
            Title
            ===================================================== */}

        <h1 className="domain-title">
          Choose familiar websites
        </h1>

        {/* =====================================================
            Description
            ===================================================== */}

        <p className="domain-description">
          Choose at least 5 from the available options which you
          find most famalier
        </p>

        {/* =====================================================
            Website options
            ===================================================== */}

        <div className="domain-options-container">
          {domainOptions.map((domain) => {
            const selected =
              selectedDomains.includes(domain)

            return (
              <button
                key={domain}
                type="button"
                className={`domain-option ${
                  selected ? 'selected' : ''
                }`}
                onClick={() => toggleDomain(domain)}
                aria-pressed={selected}
              >
                {domain}
              </button>
            )
          })}
        </div>

        {/* =====================================================
            FCI Logo
            ===================================================== */}

        <img
          src={fciLogo}
          alt="Fortune Cookie Inspector"
          className="fci-logo"
        />

        {/* =====================================================
            Next
            ===================================================== */}

        <button
          type="button"
          className={`domain-next-button ${
            isComplete ? 'enabled' : ''
          }`}
          disabled={!isComplete}
          onClick={onNext}
        >
          <span>Next</span>
        </button>
      </div>
    </section>
  )
}

function ThankYouScreen({
  onNext,
}: {
  onNext: () => void
}) {
  return (
    <section className="screen">
      <div className="thank-you-card">
        {/* =====================================================
            Success icon
            ===================================================== */}

        <div
          className="success-icon"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 134 134"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="
                M67 7
                C72 7 77 14 82 15
                C88 16 94 12 99 15
                C104 18 103 26 107 30
                C111 34 119 34 122 39
                C125 44 121 51 123 57
                C125 63 131 67 131 73
                C131 79 125 83 123 89
                C121 95 125 102 122 107
                C119 112 111 112 107 116
                C103 120 104 128 99 131
                C94 134 88 130 82 131
                C77 132 72 139 67 139
                C62 139 57 132 52 131
                C46 130 40 134 35 131
                C30 128 31 120 27 116
                C23 112 15 112 12 107
                C9 102 13 95 11 89
                C9 83 3 79 3 73
                C3 67 9 63 11 57
                C13 51 9 44 12 39
                C15 34 23 34 27 30
                C31 26 30 18 35 15
                C40 12 46 16 52 15
                C57 14 62 7 67 7Z
              "
              fill="none"
              stroke="#E4CC9A"
              strokeWidth="6"
              strokeLinejoin="round"
            />

            <path
              d="M43 73L59 89L92 53"
              fill="none"
              stroke="#E4CC9A"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* =====================================================
            Thank you
            ===================================================== */}

        <h1 className="thank-you-title">
          Thank you !
        </h1>

        {/* =====================================================
            Completion message
            ===================================================== */}

        <p className="thank-you-text">
          You have successfully completed you application at
          The Fortune Cookie Bakery as a Fortune cookies
          Inspector. We will shortly get to know about your
          shortlisting for the role.
        </p>

        {/* =====================================================
            Next
            ===================================================== */}

        <button
          type="button"
          className="thank-you-next-button"
          onClick={onNext}
        >
          <span>Next</span>
        </button>
      </div>
    </section>
  )
}

function App() {
  const [scale, setScale] = useState(1)
  const [currentScreen, setCurrentScreen] =
    useState<Screen>('employee')

  const [employeeId, setEmployeeId] = useState('')
  const [designation, setDesignation] = useState('')
  const [isDesignationOpen, setIsDesignationOpen] =
    useState(false)

  useEffect(() => {
    const updateScale = () => {
      const scaleX = window.innerWidth / 1920
      const scaleY = window.innerHeight / 1080

      setScale(Math.min(scaleX, scaleY))
    }

    updateScale()

    window.addEventListener('resize', updateScale)

    return () => {
      window.removeEventListener('resize', updateScale)
    }
  }, [])

  const scaledScreenStyle = {
    transform: `scale(${scale})`,
    transformOrigin: 'center center',
  }

  return (
    <main className="screen-wrapper">
      {/* =====================================================
          SCREEN 1 — EMPLOYEE DETAILS
          ===================================================== */}

      {currentScreen === 'employee' && (
        <section
          className="screen"
          style={scaledScreenStyle}
        >
          <div className="employee-id">
            <label htmlFor="employee-id">
              TCS Emp. ID*
            </label>

            <input
              id="employee-id"
              type="text"
              placeholder="Ex. 2977402"
              value={employeeId}
              onChange={(event) =>
                setEmployeeId(event.target.value)
              }
            />
          </div>

          <div className="designation">
            <label>Designation*</label>

            <div className="designation-select">
              <button
                type="button"
                className="designation-trigger"
                onClick={() =>
                  setIsDesignationOpen(
                    (open) => !open,
                  )
                }
                aria-expanded={isDesignationOpen}
                aria-haspopup="listbox"
              >
                <span
                  className="search-icon"
                  aria-hidden="true"
                />

                <span
                  className={
                    designation
                      ? 'designation-value selected'
                      : 'designation-value placeholder'
                  }
                >
                  {designation ||
                    'Choose from options'}
                </span>

                <span
                  className={`chevron ${
                    isDesignationOpen ? 'open' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isDesignationOpen && (
                <div
                  className="designation-menu"
                  role="listbox"
                >
                  {designationOptions.map(
                    (item) => (
                      <button
                        key={item}
                        type="button"
                        className={`designation-option ${
                          designation === item
                            ? 'selected'
                            : ''
                        }`}
                        onClick={() => {
                          setDesignation(item)
                          setIsDesignationOpen(
                            false,
                          )
                        }}
                        role="option"
                        aria-selected={
                          designation === item
                        }
                      >
                        {item}
                      </button>
                    ),
                  )}
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            className="confirm-button"
            disabled={
              !employeeId.trim() ||
              !designation
            }
            onClick={() => {
              setCurrentScreen('inspector')
              setIsDesignationOpen(false)
            }}
          >
            <span>I Confirm</span>
          </button>
        </section>
      )}

      {/* =====================================================
          SCREEN 2 — FORTUNE COOKIE INSPECTOR
          ===================================================== */}

      {currentScreen === 'inspector' && (
        <div style={scaledScreenStyle}>
          <InspectorScreen
            onNext={() =>
              setCurrentScreen('job-application')
            }
          />
        </div>
      )}

      {/* =====================================================
          SCREEN 3 — JOB APPLICATION
          ===================================================== */}

      {currentScreen === 'job-application' && (
        <div style={scaledScreenStyle}>
          <JobApplicationScreen
            onNext={() =>
              setCurrentScreen('domains')
            }
          />
        </div>
      )}

      {/* =====================================================
          SCREEN 4 — DOMAIN SELECTION
          ===================================================== */}

      {currentScreen === 'domains' && (
        <div style={scaledScreenStyle}>
          <DomainSelectionScreen
            onNext={() =>
              setCurrentScreen('thank-you')
            }
          />
        </div>
      )}

      {/* =====================================================
          SCREEN 5 — THANK YOU
          ===================================================== */}

      {currentScreen === 'thank-you' && (
        <div style={scaledScreenStyle}>
          <ThankYouScreen
            onNext={() => {
              // Final destination is not defined yet.
            }}
          />
        </div>
      )}
    </main>
  )
}

export default App