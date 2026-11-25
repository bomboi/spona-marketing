import { useState } from 'react'
import AllFeaturesDialog from '../components/AllFeaturesDialog.jsx'
import { useLandingActions } from '../context/LandingActionsContext.jsx'
import { featureCount, featureGroups } from '../sponaFeatures.js'

const SHOWN_GROUP_COUNT = 6
const SHOWN_FEATURES_PER_GROUP = 3

export default function FeaturesSection() {
  const { openRequestForm } = useLandingActions()
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  function tryForFree() {
    setIsDialogOpen(false)
    openRequestForm()
  }

  return (
    <section className="band" aria-labelledby="features-title">
      <div className="page-width">
        <div className="features__head">
          <span className="features__count">{featureCount}</span>
          <div>
            <h2 className="section-title" id="features-title">I još mnogo toga.</h2>
            <p className="lead">Od ponude do naplate. Sve što radionici treba, bez komplikovanja.</p>
          </div>
        </div>
        <div className="features__fade">
          <div className="features__groups" aria-hidden="true">
            {featureGroups.slice(0, SHOWN_GROUP_COUNT).map((group) => {
              const hiddenFeatureCount = group.features.length - SHOWN_FEATURES_PER_GROUP
              return (
                <div className="features__group" key={group.name}>
                  <span className="features__group-name">{group.name}<small>{group.features.length}</small></span>
                  <ul>
                    {group.features.slice(0, SHOWN_FEATURES_PER_GROUP).map((feature) => <li key={feature.name}>{feature.name}</li>)}
                  </ul>
                  {hiddenFeatureCount > 0 && <span className="features__more">i još {hiddenFeatureCount}</span>}
                </div>
              )
            })}
          </div>
          <button className="button button--dark button--large features__open" type="button" onClick={() => setIsDialogOpen(true)}>
            Pogledajte svih {featureCount}
          </button>
        </div>
      </div>
      {isDialogOpen && <AllFeaturesDialog onTryForFree={tryForFree} onClose={() => setIsDialogOpen(false)} />}
    </section>
  )
}
