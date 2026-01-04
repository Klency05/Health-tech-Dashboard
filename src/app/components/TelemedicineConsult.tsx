import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  ArrowLeft, 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  MessageSquare, 
  FileText, 
  Send,
  User,
  AlertCircle,
  Printer
} from "lucide-react";

interface TelemedicineConsultProps {
  onBack: () => void;
}

export function TelemedicineConsult({ onBack }: TelemedicineConsultProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [message, setMessage] = useState("");

  const chatMessages = [
    {
      sender: "patient",
      text: "Namaste Doctor, I have severe headache since morning",
      time: "10:32 AM"
    },
    {
      sender: "doctor",
      text: "Namaste. Can you describe the headache? Where exactly is the pain?",
      time: "10:33 AM"
    },
    {
      sender: "patient",
      text: "It's on the front of my head. Also feeling dizzy.",
      time: "10:34 AM"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={onBack}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="font-semibold text-gray-900">Telemedicine Consult</h1>
                <p className="text-sm text-gray-600">Priya Sharma • 28 years</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-green-100 text-green-700">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse"></span>
                Connected
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {/* Video Area */}
        <Card className="relative overflow-hidden bg-gray-900 aspect-video">
          {/* Main Video Feed */}
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <User className="w-12 h-12 text-white" />
              </div>
              <p className="text-white font-medium">Priya Sharma</p>
              <p className="text-gray-400 text-sm">Patient</p>
            </div>
          </div>

          {/* Picture-in-Picture (Doctor) */}
          <div className="absolute top-4 right-4 w-24 h-32 bg-gray-800 rounded-lg overflow-hidden border-2 border-white">
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-1">
                  <User className="w-6 h-6 text-white" />
                </div>
                <p className="text-white text-xs">You</p>
              </div>
            </div>
          </div>

          {/* Call Duration */}
          <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
            <p className="text-white text-sm font-medium">05:23</p>
          </div>

          {/* Video Controls */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-3">
            <Button
              size="icon"
              className={`rounded-full w-12 h-12 ${isMuted ? 'bg-red-600 hover:bg-red-700' : 'bg-white/90 hover:bg-white text-gray-900'}`}
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </Button>

            <Button
              size="icon"
              className={`rounded-full w-12 h-12 ${isVideoOff ? 'bg-red-600 hover:bg-red-700' : 'bg-white/90 hover:bg-white text-gray-900'}`}
              onClick={() => setIsVideoOff(!isVideoOff)}
            >
              {isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
            </Button>

            <Button
              size="icon"
              className="rounded-full w-12 h-12 bg-red-600 hover:bg-red-700"
              onClick={onBack}
            >
              <Phone className="w-5 h-5 rotate-[135deg]" />
            </Button>
          </div>
        </Card>

        {/* Patient Quick Info */}
        <Card className="p-3 bg-red-50 border-red-200">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-900">High Risk: BP 152/94 mmHg</p>
              <p className="text-xs text-red-700 mt-1">Pregnancy 32 weeks • AI Risk Score: 78/100</p>
            </div>
          </div>
        </Card>

        {/* Tabs for Chat and Notes */}
        <Tabs defaultValue="chat" className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="chat">
              <MessageSquare className="w-4 h-4 mr-1" />
              Chat
            </TabsTrigger>
            <TabsTrigger value="notes">
              <FileText className="w-4 h-4 mr-1" />
              Notes
            </TabsTrigger>
            <TabsTrigger value="prescription">
              <Printer className="w-4 h-4 mr-1" />
              Rx
            </TabsTrigger>
          </TabsList>

          {/* Chat Tab */}
          <TabsContent value="chat" className="mt-4">
            <Card className="bg-white">
              <div className="h-64 overflow-y-auto p-4 space-y-3">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.sender === 'doctor' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        msg.sender === 'doctor'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <p
                        className={`text-xs mt-1 ${
                          msg.sender === 'doctor' ? 'text-blue-100' : 'text-gray-500'
                        }`}
                      >
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t p-3">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <Button size="icon" className="bg-blue-600 hover:bg-blue-700">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Notes Tab */}
          <TabsContent value="notes" className="mt-4">
            <Card className="p-4 bg-white">
              <h3 className="font-medium text-gray-900 mb-3">Consultation Notes</h3>
              <Textarea
                placeholder="Enter consultation notes, symptoms, examination findings..."
                className="min-h-[200px]"
                defaultValue="Chief Complaint: Severe headache and dizziness since morning

Examination:
- BP: 152/94 mmHg (elevated)
- Patient appears uncomfortable
- Reports pain in frontal region

Assessment:
- Possible pregnancy-induced hypertension
- Risk of preeclampsia

Plan:
- Order urine protein test
- Prescribe antihypertensive
- Refer to district hospital for detailed evaluation"
              />
              <Button className="w-full mt-3 bg-blue-600 hover:bg-blue-700">
                Save Notes
              </Button>
            </Card>
          </TabsContent>

          {/* Prescription Tab */}
          <TabsContent value="prescription" className="mt-4">
            <Card className="p-4 bg-white space-y-4">
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Prescription</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="font-medium text-sm">1. Methyldopa 250mg</p>
                    <p className="text-sm text-gray-600">1 tablet twice daily after meals</p>
                    <p className="text-xs text-gray-500 mt-1">Duration: 7 days</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="font-medium text-sm">2. Calcium supplement</p>
                    <p className="text-sm text-gray-600">1 tablet once daily</p>
                    <p className="text-xs text-gray-500 mt-1">Duration: 30 days</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-2">Tests Ordered</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked readOnly />
                    <span>Urine Protein Test</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked readOnly />
                    <span>Liver Function Test</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked readOnly />
                    <span>Kidney Function Test</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t">
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  Refer to District Hospital
                </Button>
                <Button className="w-full" variant="outline">
                  <Printer className="w-4 h-4 mr-2" />
                  Print Prescription
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 pb-6">
          <Button variant="outline" className="h-12">
            View Medical History
          </Button>
          <Button className="h-12 bg-teal-600 hover:bg-teal-700">
            Complete Consultation
          </Button>
        </div>
      </div>
    </div>
  );
}
