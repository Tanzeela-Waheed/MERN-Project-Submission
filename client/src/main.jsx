
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Bitenspice from './Bitenspice'
import { Provider } from 'react-redux'
import store from './redux/store'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
 <Bitenspice/>
  </Provider>,
)





  

