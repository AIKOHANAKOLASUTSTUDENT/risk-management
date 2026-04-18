import { useState } from "react";
import { Plus, Edit, Trash2, Search, Calculator } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const initialRisks = [
  {
    id: "R-001",
    name: "Ketiadaan Genset Cadangan",
    asset: "Power System",
    vulnerability: "No backup power",
    threat: "Power outage >4 hours",
    category: "Power",
    likelihood: 3,
    impact: 3,
    score: 9,
    level: "High",
    status: "In Progress",
  },
  {
    id: "R-002",
    name: "Jaringan Internet Buruk",
    asset: "Network Infrastructure",
    vulnerability: "Single ISP, weak signal",
    threat: "Connection loss",
    category: "Network",
    likelihood: 3,
    impact: 2,
    score: 6,
    level: "Medium",
    status: "Mitigated",
  },
  {
    id: "R-003",
    name: "Single Point of Failure - Server",
    asset: "Main Server",
    vulnerability: "No redundancy",
    threat: "Server crash",
    category: "Network",
    likelihood: 3,
    impact: 3,
    score: 9,
    level: "High",
    status: "Not Started",
  },
];

export function RiskManagement() {
  const [risks, setRisks] = useState(initialRisks);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [likelihood, setLikelihood] = useState(1);
  const [impact, setImpact] = useState(1);

  const calculateRiskScore = () => likelihood * impact;
  const getRiskLevel = (score: number) => {
    if (score <= 2) return "Low";
    if (score <= 4) return "Medium";
    return "High";
  };

  const filteredRisks = risks.filter(
    (risk) =>
      risk.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      risk.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Risk Management
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Complete end-to-end risk assessment and tracking
          </p>
        </div>
        <Button
          onClick={() => setShowAddModal(true)}
          className="bg-[#1e3a8a] hover:bg-[#1e40af] text-white flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Risk
        </Button>
      </div>

      {/* Search and Filter */}
      <Card className="p-4">
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search risks by name or category..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]">
            <option value="">All Categories</option>
            <option value="Power">Power</option>
            <option value="Network">Network</option>
            <option value="Human Error">Human Error</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]">
            <option value="">All Risk Levels</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </Card>

      {/* Risks Table */}
      <Card className="p-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-semibold">Risk ID</TableHead>
                <TableHead className="font-semibold">Risk Name</TableHead>
                <TableHead className="font-semibold">Category</TableHead>
                <TableHead className="font-semibold">L × I</TableHead>
                <TableHead className="font-semibold">Score</TableHead>
                <TableHead className="font-semibold">Level</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRisks.map((risk) => (
                <TableRow key={risk.id} className="hover:bg-gray-50">
                  <TableCell className="font-medium text-[#1e3a8a]">
                    {risk.id}
                  </TableCell>
                  <TableCell className="font-medium">{risk.name}</TableCell>
                  <TableCell>{risk.category}</TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-600">
                      {risk.likelihood} × {risk.impact}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`${
                        risk.level === "High"
                          ? "bg-red-600 text-white hover:bg-red-700"
                          : risk.level === "Medium"
                          ? "bg-yellow-600 text-white hover:bg-yellow-700"
                          : "bg-green-600 text-white hover:bg-green-700"
                      }`}
                    >
                      {risk.score}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`border-0 ${
                        risk.level === "High"
                          ? "bg-red-100 text-red-800 hover:bg-red-100"
                          : risk.level === "Medium"
                          ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                          : "bg-green-100 text-green-800 hover:bg-green-100"
                      }`}
                    >
                      {risk.level}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`border-0 ${
                        risk.status === "Mitigated"
                          ? "bg-green-100 text-green-800 hover:bg-green-100"
                          : risk.status === "In Progress"
                          ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                          : "bg-red-100 text-red-800 hover:bg-red-100"
                      }`}
                    >
                      {risk.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-2">
                      <Button variant="ghost" size="sm" className="hover:bg-gray-100">
                        <Edit className="w-4 h-4 text-gray-600" />
                      </Button>
                      <Button variant="ghost" size="sm" className="hover:bg-gray-100">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Add Risk Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 overflow-y-auto">
          <Card className="w-full max-w-3xl p-6 m-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Add New Risk Assessment
            </h3>
            <div className="space-y-4">
              {/* Asset Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Asset *
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]">
                  <option value="">Select asset</option>
                  <option value="Power System">Power System</option>
                  <option value="Main Server">Main Server</option>
                  <option value="POS System">POS System</option>
                </select>
              </div>

              {/* Vulnerability Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vulnerability *
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]">
                  <option value="">Select vulnerability</option>
                  <option value="No backup power">No backup power source</option>
                  <option value="No redundancy">No server redundancy</option>
                </select>
              </div>

              {/* Threat Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Threat *
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]">
                  <option value="">Select threat</option>
                  <option value="Power outage">Power outage &gt;4 hours</option>
                  <option value="Server crash">Server crash</option>
                </select>
              </div>

              {/* Risk Calculation Section */}
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-4">
                  <Calculator className="w-5 h-5 text-blue-600" />
                  <h4 className="font-semibold text-gray-900">Risk Calculation</h4>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Likelihood (1-3) *
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="3"
                      value={likelihood}
                      onChange={(e) => setLikelihood(Number(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                      required
                    />
                    <p className="text-xs text-gray-600 mt-1">
                      1=Low, 2=Medium, 3=High
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Impact (1-3) *
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="3"
                      value={impact}
                      onChange={(e) => setImpact(Number(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                      required
                    />
                    <p className="text-xs text-gray-600 mt-1">
                      1=Low, 2=Medium, 3=High
                    </p>
                  </div>
                </div>

                {/* Auto-calculated Results */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-blue-200">
                  <div className="text-center p-3 bg-white rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Risk Score</p>
                    <p className="text-3xl font-bold text-gray-900">
                      {calculateRiskScore()}
                    </p>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Risk Level</p>
                    <Badge
                      className={`text-lg px-4 py-2 ${
                        getRiskLevel(calculateRiskScore()) === "High"
                          ? "bg-red-100 text-red-800"
                          : getRiskLevel(calculateRiskScore()) === "Medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {getRiskLevel(calculateRiskScore())}
                    </Badge>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]">
                  <option value="">Select category</option>
                  <option value="Power">Power</option>
                  <option value="Network">Network</option>
                  <option value="Human Error">Human Error</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <Button className="flex-1 bg-[#1e3a8a] hover:bg-[#1e40af] text-white">
                  Save Risk
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
