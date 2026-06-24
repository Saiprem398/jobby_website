import {BrowserRouter, Switch, Route, Redirect} from 'react-router-dom'

import LoginPage from './components/LoginPage'
import HomePage from './components/HomePage'
import JobsPage from './components/JobsPage'
import JobItemDetails from './components/JobItemDetails'
import NotFoundPage from './components/NotFoundPage'
import ProtectedRoute from './components/ProtectedRoute'

import './App.css'

const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path="/login" component={LoginPage} />

      <ProtectedRoute exact path="/" component={HomePage} />

      <ProtectedRoute exact path="/jobs" component={JobsPage} />

      <ProtectedRoute exact path="/jobs/:id" component={JobItemDetails} />

      <Route exact path="/not-found" component={NotFoundPage} />

      <Redirect to="/not-found" />
    </Switch>
  </BrowserRouter>
)

export default App
