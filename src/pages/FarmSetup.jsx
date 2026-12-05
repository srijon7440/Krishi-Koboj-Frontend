import {DISTRICT_WIDE} from '../data/districts'
import { useState } from 'react'
import FarmLocation from '../components/farmer/FarmLocation'
import useLocations from '../hooks/useLocations'
import Button from '../components/common/Button'
import LanguageToggle from '../components/common/LanguageToggle'

function FarmSetup({
  language,
  setLanguage,
  onBack,
  onContinue,
  initialFarm
}) {

  const loadedDirectory = useLocations()
  const directory = initialFarm?.location && !loadedDirectory.rows.some(r=>r.district===initialFarm.location.district&&r.upazila===initialFarm.location.upazila) ? {...loadedDirectory,rows:[...loadedDirectory.rows,initialFarm.location]} : loadedDirectory
  const [gps, setGps] = useState(initialFarm?.coordinateSource==='demo' ? {coords:initialFarm.coordinates,accuracy:initialFarm.gpsAccuracy} : null)
  const [selectedCrop, setSelectedCrop] = useState(initialFarm?.selectedCrop ?? '')
  const [plantingDate, setPlantingDate] = useState(initialFarm?.plantingDate ?? '')
  const [selectedDistrict, setSelectedDistrict] = useState(initialFarm?.selectedDistrict ?? '')
  const [selectedUpazila, setSelectedUpazila] = useState(initialFarm?.selectedUpazila ?? '')
  const [landSize, setLandSize] = useState(initialFarm?.landSize ?? '')
  const [landUnit, setLandUnit] = useState(initialFarm?.landUnit ?? '')

  const [waterSource, setWaterSource] =
    useState(initialFarm?.waterSource ?? '')

  const [manureType, setManureType] =
    useState(initialFarm?.manureType ?? '')

  const [seedType, setSeedType] =
    useState(initialFarm?.seedType ?? '')

  const [errors, setErrors] = useState({})


  const bn = language === 'bn'

  const L = (bangla, english) =>
    bn ? bangla : english


  /* =========================
     TRANSLATIONS
  ========================= */


  const clearError = (field) => {

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: ''
    }))

  }


  const isValidPlantingDate = (date) => {

    if (!date) {
      return false
    }

    const today = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
    return /^\d{4}-\d{2}-\d{2}$/.test(date) && date <= today
  }


  const validateForm = () => {

    const newErrors = {}


    if (!selectedCrop) {

      newErrors.selectedCrop =
        L(
          'দয়া করে একটি ফসল নির্বাচন করুন।',
          'Please select a crop.'
        )

    }


    if (!plantingDate) {

      newErrors.plantingDate =
        L(
          'দয়া করে রোপণের তারিখ নির্বাচন করুন।',
          'Please select your planting date.'
        )

    } else if (!isValidPlantingDate(plantingDate)) {

      newErrors.plantingDate =
        L(
          'রোপণের তারিখ ভবিষ্যতের হতে পারবে না।',
          'Planting date cannot be in the future.'
        )

    }


    if (!directory.rows.some(r => r.district === selectedDistrict)) {

      newErrors.selectedDistrict =
        L(
          'দয়া করে আপনার জেলা নির্বাচন করুন।',
          'Please select your district.'
        )

    }


    if (!directory.rows.some(r => r.district === selectedDistrict && r.upazila === selectedUpazila)) {

      newErrors.selectedUpazila =
        L(
          'দয়া করে আপনার উপজেলা নির্বাচন করুন।',
          'Please select your upazila.'
        )

    }


    const size = Number(landSize)

    if (
      landSize.trim() === '' ||
      !Number.isFinite(size) ||
      size <= 0
    ) {

      newErrors.landSize =
        L(
          'দয়া করে সঠিক জমির পরিমাণ দিন।',
          'Please enter a valid positive land size.'
        )

    }


    if (!landUnit) {

      newErrors.landUnit =
        L(
          'দয়া করে পরিমাপের একক নির্বাচন করুন।',
          'Please select a measurement unit.'
        )

    }


    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }


  const handleContinue = () => {

    if (!validateForm()) {
      return
    }

    const location = directory.rows.find(r => r.district === selectedDistrict && r.upazila === selectedUpazila)
    onContinue({
      location,
      coordinates: gps?.coords || location?.coords || null,
      coordinateSource: gps ? 'demo' : location?.coordinateSource || 'district',
      gpsAccuracy: gps?.accuracy ?? null,
      selectedCrop,
      plantingDate,
      selectedDistrict,
      selectedUpazila,
      landSize,
      landUnit,
      waterSource,
      manureType,
      seedType
    })

  }


  return (
    <section className="farm-page">

      {/* Header */}

      <div className="page-topbar">

        <button
          className="back-button"
          onClick={onBack}
          aria-label={L('ফিরে যান','Go back')}
        >
          ←
        </button>

        <div className="page-topbar-title">

          <h1>
            🌿 Krishi Koboj
          </h1>

          <p>
            {L(
              'আপনার খামার সেটআপ করুন',
              'Set up your farm'
            )}
          </p>

        </div>


        <LanguageToggle language={language} setLanguage={setLanguage} />

      </div>


      {/* Page Title */}

      <div className="page-title">

        <span className="title-icon">
          🌱
        </span>

        <div>

          <h2>
            {L(
              'আপনার খামার সেটআপ করুন',
              'Set Up Your Farm'
            )}
          </h2>

          <p>
            {L(
              'আপনার খামার সম্পর্কে কিছু তথ্য দিন।',
              'Tell us a little about your farm.'
            )}
          </p>

        </div>

      </div>


      {/* Crop */}

      <section className="setup-card">

        <div className="step-title">

          <span>1</span>

          <h3>
            {L(
              'কোন ফসল?',
              'Which crop?'
            )}
          </h3>

        </div>


        <div className="crop-grid">

          <button
            className={
              selectedCrop === 'Potato'
                ? 'crop-option selected'
                : 'crop-option'
            }
            onClick={() => {
              setSelectedCrop('Potato')
              clearError('selectedCrop')
            }}
          >
            <span>🥔</span>

            <strong>
              আলু
            </strong>

            <small>
              Potato
            </small>

          </button>


          <button
            className={
              selectedCrop === 'Tomato'
                ? 'crop-option selected'
                : 'crop-option'
            }
            onClick={() => {
              setSelectedCrop('Tomato')
              clearError('selectedCrop')
            }}
          >
            <span>🍅</span>

            <strong>
              টমেটো
            </strong>

            <small>
              Tomato
            </small>

          </button>


          <button
            className={
              selectedCrop === 'Brinjal'
                ? 'crop-option selected'
                : 'crop-option'
            }
            onClick={() => {
              setSelectedCrop('Brinjal')
              clearError('selectedCrop')
            }}
          >
            <span>🍆</span>

            <strong>
              বেগুন
            </strong>

            <small>
              Brinjal
            </small>

          </button>

        </div>


        {errors.selectedCrop && (

          <p className="error-message">
            {errors.selectedCrop}
          </p>

        )}

      </section>


      {/* Planting Date */}

      <section className="setup-card">

        <div className="step-title">

          <span>2</span>

          <h3>
            {L(
              'কখন রোপণ করেছেন?',
              'When did you plant?'
            )}
          </h3>

        </div>


        <p className="helper-text">
          {L(
            'আপনার ফসল রোপণের তারিখ নির্বাচন করুন।',
            "Select your crop's planting date."
          )}
        </p>


        <input
          className="large-input"
          type="date"
          aria-label={L('রোপণের তারিখ','Planting date')}
          value={plantingDate}
          onChange={(e) => {

            setPlantingDate(e.target.value)

            if (isValidPlantingDate(e.target.value)) {
              clearError('plantingDate')
            }

          }}
        />


        {errors.plantingDate && (

          <p className="error-message">
            {errors.plantingDate}
          </p>

        )}

      </section>


      <FarmLocation directory={directory} district={selectedDistrict} upazila={selectedUpazila}
        onDistrict={value=>{setSelectedDistrict(value);setSelectedUpazila(value ? DISTRICT_WIDE : '');clearError('selectedDistrict');clearError('selectedUpazila')}}
        onUpazila={value=>{setSelectedUpazila(value);clearError('selectedUpazila')}}
        gps={gps} onGps={setGps} language={language} errors={errors} />


      {/* Land */}

      <section className="setup-card">

        <div className="step-title">

          <span>4</span>

          <h3>
            {L(
              'জমির পরিমাণ কত?',
              'How much land?'
            )}
          </h3>

        </div>


        <div className="two-column">

          <div>

            <label>
              {L(
                'জমির পরিমাণ',
                'Land Size'
              )}
            </label>


            <input
              className="large-input"
              type="number"
              min="0.01"
              step="any"
              placeholder={L(
                'পরিমাণ লিখুন',
                'Enter size'
              )}
              value={landSize}
              onChange={(e) => {

                setLandSize(e.target.value)

                const size =
                  Number(e.target.value)

                if (
                  e.target.value.trim() !== '' &&
                  Number.isFinite(size) &&
                  size > 0
                ) {
                  clearError('landSize')
                }

              }}
            />


            {errors.landSize && (

              <p className="error-message">
                {errors.landSize}
              </p>

            )}

          </div>


          <div>

            <label>
              {L(
                'একক',
                'Unit'
              )}
            </label>


            <select
              className="large-input"
              value={landUnit}
              onChange={(e) => {

                setLandUnit(e.target.value)

                clearError('landUnit')

              }}
            >

              <option value="">
                {L(
                  'নির্বাচন করুন',
                  'Choose'
                )}
              </option>

              <option value="Bigha">
                {L('বিঘা', 'Bigha')}
              </option>

              <option value="Acre">
                {L('একর', 'Acre')}
              </option>

              <option value="Shotok">
                {L('শতক', 'Shotok')}
              </option>

            </select>


            {errors.landUnit && (

              <p className="error-message">
                {errors.landUnit}
              </p>

            )}

          </div>

        </div>

      </section>


      {/* Farming Information */}

      <section className="setup-card">

        <div className="step-title">

          <span>5</span>

          <h3>
            {L(
              'আপনার কৃষি তথ্য',
              'Your farming'
            )}
          </h3>

        </div>


        <p className="question">
          💧 {L(
            'পানির উৎস',
            'Water source'
          )}
        </p>


        <div className="choice-grid">

          <button
            className={
              waterSource === 'tube'
                ? 'choice-button selected'
                : 'choice-button'
            }
            onClick={() =>
              setWaterSource('tube')
            }
          >
            🚰

            <span>
              {L(
                'নলকূপ',
                'Tubewell'
              )}
            </span>

          </button>


          <button
            className={
              waterSource === 'canal'
                ? 'choice-button selected'
                : 'choice-button'
            }
            onClick={() =>
              setWaterSource('canal')
            }
          >
            🏞️

            <span>
              {L(
                'খাল / পুকুর',
                'Canal / Pond'
              )}
            </span>

          </button>

        </div>


        <p className="question">
          🌱 {L(
            'সার',
            'Manure'
          )}
        </p>


        <div className="choice-grid">

          <button
            className={
              manureType === 'aged'
                ? 'choice-button selected'
                : 'choice-button'
            }
            onClick={() =>
              setManureType('aged')
            }
          >
            🍂

            <span>
              {L(
                'পুরনো কম্পোস্ট',
                'Aged compost'
              )}
            </span>

          </button>


          <button
            className={
              manureType === 'raw'
                ? 'choice-button selected'
                : 'choice-button'
            }
            onClick={() =>
              setManureType('raw')
            }
          >
            🐄

            <span>
              {L(
                'কাঁচা গোবর',
                'Raw manure'
              )}
            </span>

          </button>

        </div>


        <p className="question">
          🌾 {L(
            'বীজ',
            'Seed'
          )}
        </p>


        <div className="choice-grid">

          <button
            className={
              seedType === 'packet'
                ? 'choice-button selected'
                : 'choice-button'
            }
            onClick={() =>
              setSeedType('packet')
            }
          >
            📦

            <span>
              {L(
                'প্যাকেটের বীজ',
                'Packet seed'
              )}
            </span>

          </button>


          <button
            className={
              seedType === 'saved'
                ? 'choice-button selected'
                : 'choice-button'
            }
            onClick={() =>
              setSeedType('saved')
            }
          >
            🏠

            <span>
              {L(
                'সংরক্ষিত বীজ',
                'Saved seed'
              )}
            </span>

          </button>

        </div>

      </section>


      {/* Continue */}

      <Button
        className="main-cta"
        onClick={handleContinue}
      >
        {L(
          '✅ ফসল পরীক্ষা করুন',
          '✅ Check My Crop'
        )}
      </Button>

    </section>
  )
}

export default FarmSetup