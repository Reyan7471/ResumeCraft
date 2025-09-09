import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Download, Eye } from "lucide-react";
import type { Template } from "@shared/schema";

export default function CVBuilder() {
  const [, params] = useRoute("/cv-builder/:templateId");
  const [, setLocation] = useLocation();
  const templateId = params?.templateId;

  interface Experience {
    company: string;
    position: string;
    duration: string;
    description: string;
  }

  interface Education {
    institution: string;
    degree: string;
    duration: string;
    description: string;
  }

  const [cvData, setCvData] = useState<{
    title: string;
    personalInfo: {
      fullName: string;
      email: string;
      phone: string;
      address: string;
      summary: string;
    };
    experience: Experience[];
    education: Education[];
    skills: string[];
  }>({
    title: "My Professional CV",
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      summary: ""
    },
    experience: [],
    education: [],
    skills: []
  });

  const { data: templates } = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });

  const selectedTemplate = templates?.find(t => t.id === templateId) || templates?.[0];

  const handleInputChange = (section: string, field: string, value: string) => {
    setCvData(prev => ({
      ...prev,
      [section]: {
        ...(prev[section as keyof typeof prev] as object),
        [field]: value
      }
    }));
  };

  const addExperience = () => {
    setCvData(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        { company: "", position: "", duration: "", description: "" }
      ]
    }));
  };

  const addEducation = () => {
    setCvData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        { institution: "", degree: "", duration: "", description: "" }
      ]
    }));
  };

  const handlePreview = () => {
    alert("CV Preview functionality would open a modal with the formatted CV (mockup)");
  };

  const handleDownload = () => {
    alert("CV Download functionality would generate a PDF (mockup - no API integration)");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/")}
              className="mb-4 hover:bg-primary/10"
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Templates
            </Button>
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">CV Builder</h1>
                <p className="text-muted-foreground">
                  {selectedTemplate ? `Using ${selectedTemplate.name} template` : "Create your professional CV"}
                </p>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={handlePreview}
                  data-testid="button-preview"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  onClick={handleDownload}
                  data-testid="button-download"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* CV Form */}
            <div className="space-y-6">
              
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      placeholder="Enter your full name"
                      value={cvData.personalInfo.fullName}
                      onChange={(e) => handleInputChange('personalInfo', 'fullName', e.target.value)}
                      data-testid="input-full-name"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={cvData.personalInfo.email}
                        onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                        data-testid="input-email"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        placeholder="+44 123 456 7890"
                        value={cvData.personalInfo.phone}
                        onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                        data-testid="input-phone"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      placeholder="Your address"
                      value={cvData.personalInfo.address}
                      onChange={(e) => handleInputChange('personalInfo', 'address', e.target.value)}
                      data-testid="input-address"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="summary">Professional Summary</Label>
                    <Textarea
                      id="summary"
                      placeholder="Brief summary of your professional background and key achievements..."
                      rows={4}
                      value={cvData.personalInfo.summary}
                      onChange={(e) => handleInputChange('personalInfo', 'summary', e.target.value)}
                      data-testid="textarea-summary"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Experience Section */}
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Work Experience</CardTitle>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={addExperience}
                      data-testid="button-add-experience"
                    >
                      Add Experience
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {cvData.experience.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      No work experience added yet. Click "Add Experience" to get started.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {cvData.experience.map((exp, index) => (
                        <div key={index} className="space-y-4 p-4 border rounded-lg">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input placeholder="Company name" data-testid={`input-company-${index}`} />
                            <Input placeholder="Job title" data-testid={`input-position-${index}`} />
                          </div>
                          <Input placeholder="Duration (e.g., Jan 2020 - Present)" data-testid={`input-duration-${index}`} />
                          <Textarea 
                            placeholder="Job description and achievements..." 
                            rows={3}
                            data-testid={`textarea-description-${index}`}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Education Section */}
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Education</CardTitle>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={addEducation}
                      data-testid="button-add-education"
                    >
                      Add Education
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {cvData.education.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      No education added yet. Click "Add Education" to get started.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {cvData.education.map((edu, index) => (
                        <div key={index} className="space-y-4 p-4 border rounded-lg">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input placeholder="Institution name" data-testid={`input-institution-${index}`} />
                            <Input placeholder="Degree/Qualification" data-testid={`input-degree-${index}`} />
                          </div>
                          <Input placeholder="Duration (e.g., 2018 - 2022)" data-testid={`input-edu-duration-${index}`} />
                          <Textarea 
                            placeholder="Additional details..." 
                            rows={2}
                            data-testid={`textarea-edu-description-${index}`}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* CV Preview */}
            <div className="lg:sticky lg:top-8">
              <Card className="h-fit">
                <CardHeader>
                  <CardTitle>Live Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-white border-2 border-gray-200 rounded-lg p-4 min-h-[600px] max-h-[800px] shadow-sm overflow-hidden">
                    {selectedTemplate && (
                      <div className={`h-full w-full overflow-hidden ${selectedTemplate.gradient || 'gradient-blue'} p-2`}>
                        {/* Template Header */}
                        <div className={`h-2 w-full mb-4 rounded ${selectedTemplate.color}`}></div>
                        
                        {/* Name Section */}
                        <div className="mb-4">
                          <h2 className="text-lg font-bold text-gray-800 break-words">
                            {cvData.personalInfo.fullName || "Your Name"}
                          </h2>
                          <div className="text-xs text-gray-600 mt-2 space-y-1">
                            {cvData.personalInfo.email && <div className="break-all">{cvData.personalInfo.email}</div>}
                            {cvData.personalInfo.phone && <div className="break-words">{cvData.personalInfo.phone}</div>}
                            {cvData.personalInfo.address && <div className="break-words">{cvData.personalInfo.address}</div>}
                          </div>
                        </div>

                        {/* Summary Section */}
                        {cvData.personalInfo.summary && (
                          <div className="mb-4">
                            <h3 className="font-semibold text-gray-800 mb-2 text-sm">Professional Summary</h3>
                            <p className="text-xs text-gray-600 leading-relaxed break-words hyphens-auto overflow-hidden">
                              {cvData.personalInfo.summary}
                            </p>
                          </div>
                        )}

                        {/* Experience Section */}
                        {cvData.experience.length > 0 && (
                          <div className="mb-4">
                            <h3 className="font-semibold text-gray-800 mb-2 text-sm">Work Experience</h3>
                            <div className="space-y-2">
                              {cvData.experience.map((_, index) => (
                                <div key={index} className="text-xs">
                                  <div className="font-medium text-gray-800 break-words">Job Title • Company</div>
                                  <div className="text-gray-600 break-words">Duration</div>
                                  <div className="text-gray-600 mt-1 break-words">Job description...</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Education Section */}
                        {cvData.education.length > 0 && (
                          <div className="mb-4">
                            <h3 className="font-semibold text-gray-800 mb-2 text-sm">Education</h3>
                            <div className="space-y-2">
                              {cvData.education.map((_, index) => (
                                <div key={index} className="text-xs">
                                  <div className="font-medium text-gray-800 break-words">Degree • Institution</div>
                                  <div className="text-gray-600 break-words">Duration</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Empty state */}
                        {!cvData.personalInfo.fullName && cvData.experience.length === 0 && cvData.education.length === 0 && (
                          <div className="text-center text-gray-400 mt-16">
                            <p className="text-xs break-words">Start filling out your information to see the preview</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
