"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import apiClient from "../../lib/api-client";

interface Field {
  id: string;
  name: string;
  dataType: string;
  promptTemplate: string;
}

interface WorkflowFormData {
  name: string;
  fields: Field[];
}

const DATA_TYPES = [
  "text",
  "number", 
  "email",
  "url",
  "date",
  "boolean",
  "json",
  "markdown"
];

export default function BuilderPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<WorkflowFormData>({
    name: "",
    fields: []
  });
  const [currentField, setCurrentField] = useState<Field>({
    id: "",
    name: "",
    dataType: "text",
    promptTemplate: ""
  });
  const [loading, setLoading] = useState(false);
  const [workflowId, setWorkflowId] = useState<string | null>(null);

  const addField = () => {
    if (currentField.name.trim() && currentField.promptTemplate.trim()) {
      const newField: Field = {
        ...currentField,
        id: Date.now().toString() // Simple ID generation
      };
      
      setFormData(prev => ({
        ...prev,
        fields: [...prev.fields, newField]
      }));
      
      setCurrentField({
        id: "",
        name: "",
        dataType: "text",
        promptTemplate: ""
      });
    }
  };

  const removeField = (fieldId: string) => {
    setFormData(prev => ({
      ...prev,
      fields: prev.fields.filter(field => field.id !== fieldId)
    }));
  };

  const createWorkflow = async () => {
    if (!formData.name.trim()) return;
    
    setLoading(true);
    try {
      // Create the workflow
      const workflowResponse = await apiClient.post('/workflows', {
        name: formData.name
      });
      
      const newWorkflowId = workflowResponse.data.id;
      setWorkflowId(newWorkflowId);
      
      // Add each field to the workflow
      for (const field of formData.fields) {
        await apiClient.post(`/workflows/${newWorkflowId}/fields`, {
          name: field.name,
          data_type: field.dataType,
          prompt_template: field.promptTemplate
        });
      }
      
      // Redirect to main page after successful creation
      router.push('/');
      
    } catch (error) {
      console.error("Failed to create workflow:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Workflow Builder</h1>
          <button
            onClick={() => router.push('/')}
            className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded border"
          >
            Back to Workflows
          </button>
        </div>

        {/* Workflow Name Section */}
        <div className="border p-6 mb-6 rounded">
          <h2 className="text-xl font-semibold mb-4">Workflow Details</h2>
          <div>
            <label htmlFor="workflowName" className="block text-sm font-medium mb-2">
              Workflow Name:
            </label>
            <input
              id="workflowName"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full border p-3 rounded"
              placeholder="Enter workflow name..."
            />
          </div>
        </div>

        {/* Add Field Section */}
        <div className="border p-6 mb-6 rounded">
          <h2 className="text-xl font-semibold mb-4">Add Field</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="fieldName" className="block text-sm font-medium mb-2">
                Field Name:
              </label>
              <input
                id="fieldName"
                type="text"
                value={currentField.name}
                onChange={(e) => setCurrentField(prev => ({ ...prev, name: e.target.value }))}
                className="w-full border p-3 rounded"
                placeholder="Enter field name..."
              />
            </div>
            <div>
              <label htmlFor="dataType" className="block text-sm font-medium mb-2">
                Data Type:
              </label>
              <select
                id="dataType"
                value={currentField.dataType}
                onChange={(e) => setCurrentField(prev => ({ ...prev, dataType: e.target.value }))}
                className="w-full border p-3 rounded"
              >
                {DATA_TYPES.map(type => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="promptTemplate" className="block text-sm font-medium mb-2">
              Prompt Template:
            </label>
            <textarea
              id="promptTemplate"
              value={currentField.promptTemplate}
              onChange={(e) => setCurrentField(prev => ({ ...prev, promptTemplate: e.target.value }))}
              className="w-full border p-3 rounded resize-vertical"
              rows={4}
              placeholder="Enter the prompt template for this field..."
            />
          </div>
          <button
            onClick={addField}
            disabled={!currentField.name.trim() || !currentField.promptTemplate.trim()}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded border"
          >
            Add Field
          </button>
        </div>

        {/* Fields List */}
        {formData.fields.length > 0 && (
          <div className="border p-6 mb-6 rounded">
            <h2 className="text-xl font-semibold mb-4">Workflow Fields ({formData.fields.length})</h2>
            <div className="space-y-3">
              {formData.fields.map((field) => (
                <div key={field.id} className="border p-4 rounded bg-gray-50">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-medium">{field.name}</h3>
                      <p className="text-sm text-gray-600">Type: {field.dataType}</p>
                    </div>
                    <button
                      onClick={() => removeField(field.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap">
                    <strong>Prompt:</strong> {field.promptTemplate}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Create Workflow Button */}
        <div className="flex justify-end">
          <button
            onClick={createWorkflow}
            disabled={!formData.name.trim() || formData.fields.length === 0 || loading}
            className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded border text-lg"
          >
            {loading ? "Creating Workflow..." : "Create Workflow"}
          </button>
        </div>
      </div>
    </div>
  );
}
