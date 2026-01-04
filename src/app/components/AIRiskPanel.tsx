import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ArrowLeft, AlertTriangle, Brain, TrendingUp, Clipboard, FileText } from "lucide-react";

interface AIRiskPanelProps {
  onBack: () => void;
}

export function AIRiskPanel({ onBack }: AIRiskPanelProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h1 className="font-semibold text-gray-900">AI Risk Analysis</h1>
              <p className="text-sm text-gray-600">Priya Sharma • PT-1</p>
            </div>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {/* Risk Score Card */}
        <Card className="p-6 bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full">
              <Brain className="w-10 h-10 text-red-600" />
            </div>
            <div>
              <Badge className="bg-red-600 text-white mb-2">HIGH RISK</Badge>
              <h2 className="text-3xl font-semibold text-red-900">78/100</h2>
              <p className="text-sm text-red-800 mt-1">Risk Score</p>
            </div>
          </div>

          {/* Risk Factors */}
          <div className="mt-6 space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-red-900">Hypertension Risk</span>
                <span className="font-medium text-red-900">85%</span>
              </div>
              <Progress value={85} className="h-2 bg-red-200" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-orange-900">Anemia Risk</span>
                <span className="font-medium text-orange-900">65%</span>
              </div>
              <Progress value={65} className="h-2 bg-orange-200" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-amber-900">Preeclampsia Risk</span>
                <span className="font-medium text-amber-900">42%</span>
              </div>
              <Progress value={42} className="h-2 bg-amber-200" />
            </div>
          </div>
        </Card>

        {/* Why Flagged Section */}
        <Card className="p-4 bg-white">
          <div className="flex items-start gap-3 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-gray-900">Why High Risk?</h3>
              <p className="text-sm text-gray-600 mt-1">Explainable AI Analysis</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex gap-3 p-3 bg-red-50 rounded-lg">
              <div className="w-1.5 bg-red-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Elevated Blood Pressure</p>
                <p className="text-sm text-gray-600 mt-1">BP: 152/94 mmHg (Normal: &lt;140/90)</p>
                <p className="text-xs text-red-700 mt-1">⚠ Critical factor - requires immediate attention</p>
              </div>
            </div>

            <div className="flex gap-3 p-3 bg-amber-50 rounded-lg">
              <div className="w-1.5 bg-amber-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Low Hemoglobin</p>
                <p className="text-sm text-gray-600 mt-1">Hb: 10.2 g/dL (Normal: &gt;11 g/dL)</p>
                <p className="text-xs text-amber-700 mt-1">Moderate anemia in third trimester</p>
              </div>
            </div>

            <div className="flex gap-3 p-3 bg-orange-50 rounded-lg">
              <div className="w-1.5 bg-orange-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Advanced Maternal Age</p>
                <p className="text-sm text-gray-600 mt-1">Age 28 with first pregnancy</p>
                <p className="text-xs text-orange-700 mt-1">Slightly elevated risk for complications</p>
              </div>
            </div>

            <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-1.5 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Late Third Trimester</p>
                <p className="text-sm text-gray-600 mt-1">32 weeks - critical monitoring period</p>
                <p className="text-xs text-blue-700 mt-1">Close observation recommended</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Recommended Actions */}
        <Card className="p-4 bg-white">
          <div className="flex items-start gap-3 mb-4">
            <Clipboard className="w-5 h-5 text-teal-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-gray-900">Recommended Actions</h3>
              <p className="text-sm text-gray-600 mt-1">AI-Generated Care Plan</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
              <div className="flex-shrink-0 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                1
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Urgent Doctor Referral</p>
                <p className="text-sm text-gray-600 mt-1">
                  Refer to PHC doctor within 24 hours for BP management
                </p>
                <Badge className="mt-2 bg-red-600 text-white">URGENT</Badge>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border-l-4 border-amber-500">
              <div className="flex-shrink-0 w-6 h-6 bg-amber-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                2
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Iron Supplementation</p>
                <p className="text-sm text-gray-600 mt-1">
                  Continue IFA tablets. Increase to 2 tablets daily.
                </p>
                <Badge className="mt-2 bg-amber-600 text-white">PRIORITY</Badge>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                3
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Blood Tests Required</p>
                <p className="text-sm text-gray-600 mt-1">
                  Urine protein test, liver function, kidney function
                </p>
                <Badge className="mt-2 bg-blue-600 text-white">RECOMMENDED</Badge>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-teal-50 rounded-lg border-l-4 border-teal-500">
              <div className="flex-shrink-0 w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                4
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Daily Monitoring</p>
                <p className="text-sm text-gray-600 mt-1">
                  Daily BP checks and symptom monitoring at home
                </p>
                <Badge className="mt-2 bg-teal-600 text-white">ONGOING</Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Warning Signs */}
        <Card className="p-4 bg-amber-50 border-amber-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-amber-900">Watch for Warning Signs</h3>
              <ul className="mt-2 space-y-1 text-sm text-amber-800">
                <li>• Severe headache or blurred vision</li>
                <li>• Sudden swelling of face or hands</li>
                <li>• Upper abdominal pain</li>
                <li>• Decreased fetal movement</li>
              </ul>
              <p className="text-sm text-amber-900 font-medium mt-2">
                → Immediately contact doctor if any symptoms appear
              </p>
            </div>
          </div>
        </Card>

        {/* AI Model Info */}
        <Card className="p-4 bg-gray-50">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-gray-600 mt-0.5" />
            <div>
              <p className="text-sm text-gray-600">
                Analysis based on WHO guidelines and trained on 50,000+ maternal health records.
                Model accuracy: 89%. Last updated: Dec 2025.
              </p>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pb-6">
          <Button variant="outline" className="h-12">
            <FileText className="w-4 h-4 mr-2" />
            Print Report
          </Button>
          <Button className="h-12 bg-red-600 hover:bg-red-700">
            Initiate Referral
          </Button>
        </div>
      </div>
    </div>
  );
}
