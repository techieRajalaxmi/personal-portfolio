import React from 'react';
import { Activity, TrendingUp, AlertCircle, Clock, CheckCircle, XCircle } from 'lucide-react';
import { mockAnalytics } from '../data/mock';

const Analytics = () => {
  const { apiUsage, requestBreakdown, responseTimes, recentErrors, topEndpoints } = mockAnalytics;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">API Analytics Dashboard</h1>
              <p className="text-xl text-gray-600">Monitor API usage, performance, and statistics</p>
            </div>
            <Activity className="h-16 w-16 text-gray-400" />
          </div>
        </div>
      </section>

      {/* Overview Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Total Requests</h3>
                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{apiUsage.totalRequests.toLocaleString()}</p>
              <p className="text-xs text-green-600 font-medium">+12.5% from last month</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Success Rate</h3>
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{apiUsage.successRate}%</p>
              <p className="text-xs text-gray-500">Excellent performance</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Total Errors</h3>
                <XCircle className="h-5 w-5 text-red-500" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{apiUsage.errorCount.toLocaleString()}</p>
              <p className="text-xs text-gray-500">{((apiUsage.errorCount / apiUsage.totalRequests) * 100).toFixed(1)}% error rate</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Avg Response Time</h3>
                <Clock className="h-5 w-5 text-blue-500" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{apiUsage.avgResponseTime}ms</p>
              <p className="text-xs text-green-600 font-medium">Fast response</p>
            </div>
          </div>

          {/* API Usage Trends */}
          <div className="bg-white rounded-xl shadow-sm p-8 mb-12 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">API Usage Trends</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Requests</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Success</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Errors</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Success Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {apiUsage.trends.map((trend, idx) => (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">{new Date(trend.date).toLocaleDateString()}</td>
                      <td className="py-3 px-4 text-center text-sm text-gray-900 font-medium">{trend.requests.toLocaleString()}</td>
                      <td className="py-3 px-4 text-center text-sm text-green-600">{trend.success.toLocaleString()}</td>
                      <td className="py-3 px-4 text-center text-sm text-red-600">{trend.errors}</td>
                      <td className="py-3 px-4 text-center text-sm text-gray-900">
                        {((trend.success / trend.requests) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Request Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Request Breakdown</h2>
              <div className="space-y-4">
                {requestBreakdown.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{item.method}</span>
                      <span className="text-sm text-gray-600">
                        {item.count.toLocaleString()} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gray-900 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Endpoints */}
            <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Endpoints</h2>
              <div className="space-y-4">
                {topEndpoints.map((endpoint, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-mono text-sm text-gray-900 mb-1">{endpoint.endpoint}</p>
                      <p className="text-xs text-gray-600">{endpoint.requests.toLocaleString()} requests</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{endpoint.avgResponseTime}ms</p>
                      <p className="text-xs text-gray-600">avg time</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Response Times */}
          <div className="bg-white rounded-xl shadow-sm p-8 mb-12 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Response Times by Endpoint</h2>
            <div className="space-y-4">
              {responseTimes.map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-sm text-gray-900">{item.endpoint}</span>
                    <span className="text-sm text-gray-600">{item.avgTime}ms</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        item.avgTime < 100 ? 'bg-green-500' : item.avgTime < 200 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${(item.avgTime / 250) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Errors */}
          <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
            <div className="flex items-center mb-6">
              <AlertCircle className="h-6 w-6 text-red-500 mr-2" />
              <h2 className="text-2xl font-bold text-gray-900">Recent Errors</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Timestamp</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Endpoint</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Error Code</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Message</th>
                  </tr>
                </thead>
                <tbody>
                  {recentErrors.map((error) => (
                    <tr key={error.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(error.timestamp).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-sm font-mono text-gray-900">{error.endpoint}</td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-block px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                          {error.errorCode}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{error.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Analytics;