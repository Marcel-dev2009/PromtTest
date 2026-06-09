import { getUrlStats, getAllUrls } from "@/lib/db"
import type { ShortUrl } from "@/types/url-shortener" // Add this import

export default async function Analytics() {
  // Get URL statistics
  const stats = await getUrlStats()

  // Get all URLs ordered by click count
  const urls = await getAllUrls()
  const topUrls = [...urls].sort((a, b) => b.click_count - a.click_count).slice(0, 10)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium mb-2">Total URLs</h2>
          <p className="text-3xl font-bold">{stats.totalUrls}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium mb-2">Active URLs</h2>
          <p className="text-3xl font-bold">{stats.activeUrls}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium mb-2">Total Clicks</h2>
          <p className="text-3xl font-bold">{stats.totalClicks}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium mb-4">Top Performing URLs</h2>
          <div className="space-y-3">
            {topUrls.map((url, index) => (
              <div key={url.id} className="flex justify-between items-center">
                <div className="flex items-center">
                  <span className="w-6 text-gray-500">{index + 1}.</span>
                  <span className="font-medium text-primary-600">/{url.slug}</span>
                </div>
                <span className="bg-gray-100 px-2 py-1 rounded text-sm">{url.click_count} clicks</span>
              </div>
            ))}
            {topUrls.length === 0 && <div className="text-center text-gray-500">No data available</div>}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium mb-4">URL Statistics</h2>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-500">Average Clicks per URL:</span>
              <span className="font-medium">
                {stats.totalUrls ? Math.round((stats.totalClicks / stats.totalUrls) * 10) / 10 : 0}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Active URL Percentage:</span>
              <span className="font-medium">
                {stats.totalUrls ? Math.round((stats.activeUrls / stats.totalUrls) * 100) : 0}%
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium">All URLs</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Short URL
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Destination
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Clicks
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Created
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {urls.map((url: ShortUrl) => (
                <tr key={url.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-600">/{url.slug}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 max-w-xs truncate">
                    {url.destination_url}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{url.click_count}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {url.is_active ? (
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                        Active
                      </span>
                    ) : (
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                        Inactive
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(url.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {urls.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
