// src/hooks/useZhouyiInfo.js
import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'

export function useZhouyiInfo() {
  const { user, token } = useAuth()
  const [entries, setEntries] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  useEffect(() => {
    // console.log('🔔 useZhouyiInfo effect 触发', {
    //   email: user?.email,
    //   token
    // })

    // // 没有 email 则跳过
    // if (!user?.email) {
    //   console.log('⏭ 跳过：user.email 为空')
    //   return
    // }
    // // 没有 token 则跳过
    // if (!token) {
    //   console.log('⏭ 跳过：token 为空')
    //   return
    // }

    console.log('🏃 开始请求 /api/profile…')
      // 如果 email/token 不可用，重置所有 state
      if (!user?.email || !token) {
      setEntries([])
      setLoading(false)
      setError(null)
      return
      }

      // 用户发生变化：立刻清空旧数据、进 Loading
      setEntries([])
      setError(null)
      setLoading(true)

    fetch(`http://localhost:3004/api/profile/${encodeURIComponent(user.email)}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(data => {
        console.log('✅ 拿到数据：', data)
        if (!Array.isArray(data)) throw new Error('返回数据不是数组')
        setEntries(data)
      })
      .catch(err => {
        console.error('❌ 请求出错：', err)
        setError(err.message || '未知错误')
      })
      .finally(() => setLoading(false))

  // 用 user?.email 和 token 做依赖，确保 email 和 token 任一变化都会触发
  }, [user?.email, token])

  return { entries, loading, error }
}
