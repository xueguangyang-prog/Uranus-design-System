import { useState } from 'react';
import {
  Button,
  Checkbox,
  Dropdown,
  InlineNotification,
  RadioButton,
  RadioButtonGroup,
  Tag,
  TextInput,
  Toggle,
} from '@carbon/react';

const vehicleOptions = [
  { id: 'bmw-m3-g80', text: 'BMW M3 (G80)' },
  { id: 'bmw-m4-g82', text: 'BMW M4 (G82)' },
  { id: 'bmw-m5-f90', text: 'BMW M5 (F90)' },
];

function Specimen({ title, code, children, note }) {
  return (
    <section className="pads-specimen">
      <div className="pads-section-heading">
        <h3>{title}</h3>
        <span>{code}</span>
      </div>
      {children}
      {note ? <p className="pads-note">{note}</p> : null}
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState('light');
  const [vehicle, setVehicle] = useState('bmw-m3-g80');
  const [wheelFinish, setWheelFinish] = useState('satin-black');
  const [showFitment, setShowFitment] = useState(true);

  return (
    <div className="pads-preview pads-theme" data-theme={theme}>
      <header className="pads-header">
        <div className="pads-brand">
          <div className="pads-brand-mark" aria-hidden="true" />
          <div>
            <p className="pads-brand-name">PADS</p>
            <p className="pads-brand-subtitle">Precision Automotive Design System</p>
          </div>
        </div>
        <Button kind="tertiary" size="sm" className="pads-theme-toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Switch to {theme === 'light' ? 'dark' : 'light'} theme
        </Button>
      </header>

      <main className="pads-main">
        <div className="pads-intro">
          <p className="pads-eyebrow">Component foundation / Carbon v11</p>
          <h1 className="pads-title">Built on Carbon.<br />Defined by PADS.</h1>
          <p className="pads-description">
            A live specimen of IBM Carbon components using the PADS brand foundation.
            Standard controls inherit Carbon interaction and accessibility behavior;
            PADS adds the visual identity and automotive-specific language.
          </p>
          <div className="pads-control-row" style={{ marginTop: '1.25rem' }}>
            <Tag type="blue">Carbon-backed</Tag>
            <Tag type="cool-gray">PADS theme</Tag>
            <Tag type="green">React components</Tag>
          </div>
        </div>

        <section className="pads-section">
          <div className="pads-section-heading">
            <h2>Action controls</h2>
            <span>BUTTON / TAG</span>
          </div>
          <div className="pads-specimen-grid">
            <Specimen title="Button variants" code="CDS / BUTTON">
              <div className="pads-control-row">
                <Button kind="primary">Configure wheels</Button>
                <Button kind="secondary">View specifications</Button>
                <Button kind="tertiary">Learn more</Button>
                <Button kind="danger">Remove selection</Button>
              </div>
            </Specimen>
            <Specimen title="Button sizes and states" code="CDS / BUTTON">
              <div className="pads-control-row">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <Button disabled>Disabled</Button>
              </div>
              <p className="pads-note">Carbon owns button semantics and interaction states; PADS owns brand treatment.</p>
            </Specimen>
          </div>
        </section>

        <section className="pads-section">
          <div className="pads-section-heading">
            <h2>Form controls</h2>
            <span>INPUT / DROPDOWN / CHECKBOX / RADIO / TOGGLE</span>
          </div>
          <div className="pads-specimen-grid">
            <Specimen title="Text input" code="CDS / TEXT INPUT">
              <div className="pads-field-stack">
                <TextInput id="wheel-diameter" labelText="Wheel diameter" placeholder="e.g. 20 in" helperText="Enter the nominal wheel diameter." />
                <TextInput id="fitment-offset" labelText="Offset (ET)" placeholder="e.g. ET35" value="ET35" readOnly />
              </div>
            </Specimen>
            <Specimen title="Vehicle dropdown" code="CDS / DROPDOWN">
              <Dropdown
                id="vehicle-select"
                titleText="Select vehicle"
                label="Choose a BMW model"
                items={vehicleOptions}
                itemToString={(item) => item?.text ?? ''}
                selectedItem={vehicleOptions.find((item) => item.id === vehicle)}
                onChange={({ selectedItem }) => setVehicle(selectedItem?.id ?? '')}
              />
            </Specimen>
            <Specimen title="Selection controls" code="CDS / CHECKBOX + RADIO">
              <div className="pads-field-stack">
                <Checkbox id="show-fitment" labelText="Show fitment details" checked={showFitment} onChange={(_, { checked }) => setShowFitment(checked)} />
                <RadioButtonGroup legendText="Wheel finish" name="wheel-finish" valueSelected={wheelFinish} onChange={(value) => setWheelFinish(value)}>
                  <div className="pads-radio-stack">
                    <RadioButton id="finish-black" labelText="Satin black" value="satin-black" />
                    <RadioButton id="finish-silver" labelText="Brushed silver" value="brushed-silver" />
                    <RadioButton id="finish-bronze" labelText="Titanium bronze" value="titanium-bronze" />
                  </div>
                </RadioButtonGroup>
                <Toggle id="fitment-toggle" labelText="Fitment confirmation" labelA="Off" labelB="On" toggled={showFitment} onToggle={setShowFitment} />
              </div>
            </Specimen>
            <Specimen title="Feedback and status" code="CDS / INLINE NOTIFICATION">
              <div className="pads-field-stack">
                <InlineNotification
                  kind="success"
                  lowContrast
                  title="Vehicle selected"
                  subtitle="BMW M3 (G80) is ready for wheel configuration."
                  hideCloseButton
                />
                <InlineNotification
                  kind="warning"
                  lowContrast
                  title="Fitment requires verification"
                  subtitle="Confirm brake clearance and approved wheel specifications before ordering."
                  hideCloseButton
                />
              </div>
            </Specimen>
          </div>
        </section>

        <section className="pads-section">
          <div className="pads-section-heading">
            <h2>Automotive data treatment</h2>
            <span>PADS / DOMAIN STYLE</span>
          </div>
          <Specimen title="Fitment specification" code="PADS / TECHNICAL DATA">
            <div className="pads-control-row">
              <Tag type="blue">BMW M3 (G80)</Tag>
              <Tag type="cool-gray">Front axle</Tag>
            </div>
            <div className="pads-control-row" style={{ marginTop: '1rem', gap: '2rem' }}>
              <div><div className="pads-note">PCD</div><strong className="pads-technical-data">5×112</strong></div>
              <div><div className="pads-note">Center bore</div><strong className="pads-technical-data">66.6 mm</strong></div>
              <div><div className="pads-note">Offset</div><strong className="pads-technical-data">ET35</strong></div>
            </div>
            {showFitment ? <p className="pads-note">Illustrative specimen data only. Not a vehicle fitment recommendation.</p> : null}
          </Specimen>
        </section>
      </main>
    </div>
  );
}
