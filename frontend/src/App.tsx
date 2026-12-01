import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { App as AntdApp, ConfigProvider } from 'antd'
import { AuthProvider } from './context/AuthContext'
import LoginPage from './page/LoginPage'
import RegisterPage from './page/RegisterPage'
import ProtectedRoute from './components/ProtectedRoute'
import ChatPage from './page/ChatPage'

function App() {
  return (
    <ConfigProvider>
      <AntdApp>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path='/register' element={<RegisterPage />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/" element={<ChatPage />} />
              </Route>
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </AntdApp>
    </ConfigProvider >
  )
}

export default App
