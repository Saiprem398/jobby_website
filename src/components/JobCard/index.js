import './index.css'
import {Link} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'

const JobCard = props => {
  const {jobDetails} = props

  const {
    id,
    title,
    companyLogoUrl,
    rating,
    location,
    employmentType,
    packagePerAnnum,
    jobDescription,
  } = jobDetails

  return (
    <Link to={`/jobs/${id}`} className="job-link">
      <li className="job-card">
        <div className="company-container">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />

          <div>
            <h1 className="job-title">{title}</h1>

            <div className="rating-container">
              <FaStar className="star-icon" />
              <p className="rating">{rating}</p>
            </div>
          </div>
        </div>

        <div className="location-package-container">
          <div className="location-employment-container">
            <div className="icon-text-container">
              <MdLocationOn />
              <p>{location}</p>
            </div>

            <div className="icon-text-container">
              <BsBriefcaseFill />
              <p>{employmentType}</p>
            </div>
          </div>

          <p className="package">{packagePerAnnum}</p>
        </div>

        <hr />

        <h1 className="description-heading">Description</h1>

        <p className="description">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobCard
