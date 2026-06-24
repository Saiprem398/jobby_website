import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const FiltersGroup = props => {
  const {changeEmploymentType, changeSalaryRange} = props

  const onChangeEmployment = event => {
    changeEmploymentType(event.target.id)
  }

  const onChangeSalary = event => {
    changeSalaryRange(event.target.id)
  }

  return (
    <div className="filters-group-container">
      <hr className="horizontal-line" />

      <h1 className="filter-heading">Type of Employment</h1>

      <ul className="filter-list">
        {employmentTypesList.map(eachType => (
          <li key={eachType.employmentTypeId} className="filter-item">
            <input
              type="checkbox"
              id={eachType.employmentTypeId}
              onChange={onChangeEmployment}
            />

            <label htmlFor={eachType.employmentTypeId}>{eachType.label}</label>
          </li>
        ))}
      </ul>

      <hr className="horizontal-line" />

      <h1 className="filter-heading">Salary Range</h1>

      <ul className="filter-list">
        {salaryRangesList.map(eachSalary => (
          <li key={eachSalary.salaryRangeId} className="filter-item">
            <input
              type="radio"
              name="salary"
              id={eachSalary.salaryRangeId}
              onChange={onChangeSalary}
            />

            <label htmlFor={eachSalary.salaryRangeId}>{eachSalary.label}</label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FiltersGroup
