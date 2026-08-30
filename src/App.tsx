import { useEffect, useState } from 'react'
import './App.css'

const designations = [
  'Manager',
  'Software Developer',
  'Human Resources',
  'Data Analyst',
  'Researcher',
  'Accountant',
  'Delivery Agent',
]

type Screen = 'employee' | 'inspector'

function InspectorScreen({
  onNext,
}: {
  onNext: () => void
}) {
  return (
    <section className="screen">
      <div className="inspector-card">
        {/* Figma: FCI */}
        <h1 className="inspector-title">FCI</h1>

        {/* Figma: first paragraph */}
        <p className="inspector-text inspector-text-first">
          You are applying for a role of Fortune Cookie Inspector (FCI). FCI
          inspects the quality of the fortune cookie and the fortune inside it.
        </p>

        {/* Figma: second paragraph */}
        <p className="inspector-text inspector-text-second">
          You have just graduated from your culinary bakery education. You are
          looking for a job and applied to a re-knowned Fortune Cookie Factory.
        </p>

        {/* Figma: Rectangle 59 */}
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

function App() {
  const [scale, setScale] = useState(1)
  const [currentScreen, setCurrentScreen] = useState<Screen>('employee')

  const [employeeId, setEmployeeId] = useState('')
  const [designation, setDesignation] = useState('')
  const [isDesignationOpen, setIsDesignationOpen] = useState(false)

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

  return (
    <main className="screen-wrapper">
      {currentScreen === 'employee' ? (
        <section
          className="screen"
          style={{ transform: `scale(${scale})` }}
        >
          {/* =====================================================
              Employee Details Screen
              ===================================================== */}

          {/* Figma: Group 82 */}
          <div className="employee-id">
            <label htmlFor="employee-id">TCS Emp. ID*</label>

            <input
              id="employee-id"
              type="text"
              placeholder="Ex. 2977402"
              value={employeeId}
              onChange={(event) => setEmployeeId(event.target.value)}
            />
          </div>

          {/* Figma: Component 63 / Group 83 */}
          <div className="designation">
            <label htmlFor="designation">Designation*</label>

            <div className="designation-select">
              <button
                type="button"
                className="designation-trigger"
                onClick={() =>
                  setIsDesignationOpen((open) => !open)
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
                  {designation || 'Choose from options'}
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
                  {designations.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`designation-option ${
                        designation === item ? 'selected' : ''
                      }`}
                      onClick={() => {
                        setDesignation(item)
                        setIsDesignationOpen(false)
                      }}
                      role="option"
                      aria-selected={designation === item}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Figma: Rectangle 59 */}
          <button
            type="button"
            className="confirm-button"
            disabled={!employeeId.trim() || !designation}
            onClick={() => {
              setCurrentScreen('inspector')
              setIsDesignationOpen(false)
            }}
          >
            <span>I Confirm</span>
          </button>
        </section>
      ) : (
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
          }}
        >
          <InspectorScreen
            onNext={() => {
              // The next Figma state will be connected here.
            }}
          />
        </div>
      )}
    </main>
  )
}

export default App