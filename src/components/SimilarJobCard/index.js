import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

const SimilarJobCard = props => {
  const {jobDetails} = props

  const {
    title,
    companyLogoUrl,
    rating,
    location,
    employmentType,
    jobDescription,
  } = jobDetails

  return (
    <li className="similar-job-card">
      <div className="similar-company-container">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
          className="similar-company-logo"
        />

        <div>
          <h1 className="similar-job-title">{title}</h1>

          <div className="similar-rating-container">
            <FaStar className="star-icon" />
            <p>{rating}</p>
          </div>
        </div>
      </div>

      <h1 className="similar-description-heading">Description</h1>

      <p>{jobDescription}</p>

      <div className="similar-location-employment-container">
        <div className="icon-text-container">
          <MdLocationOn />
          <p>{location}</p>
        </div>

        <div className="icon-text-container">
          <BsBriefcaseFill />
          <p>{employmentType}</p>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobCard
