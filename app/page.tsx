"use client";

import { useState } from "react";
import { Workflow } from "../lib/types";
import apiClient from "../lib/api-client";

export default function Home() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>("");
  const [workflow, setWorkflow] = useState<Workflow | null>(null);
  const [userInput, setUserInput] = useState<string>("");
  const [results, setResults] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchWorkflows = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await apiClient.get('/workflows');
      setWorkflows(response.data);
    } catch (error: unknown) {
      let errorMessage = "Failed to fetch workflows";
      
      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (error && typeof error === 'object' && 'response' in error) {
        const apiError = error as { response?: { data?: { message?: string } } };
        errorMessage = apiError.response?.data?.message || errorMessage;
      }
      
      setError(errorMessage);
      console.error("Failed to fetch workflows:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchWorkflow = async (workflowId: string) => {
    setLoading(true);
    setError("");
    try {
      const response = await apiClient.get(`/workflows/${workflowId}`);
      setWorkflow(response.data);
    } catch (error: unknown) {
      let errorMessage = "Failed to fetch workflow";
      
      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (error && typeof error === 'object' && 'response' in error) {
        const apiError = error as { response?: { data?: { message?: string } } };
        errorMessage = apiError.response?.data?.message || errorMessage;
      }
      
      setError(errorMessage);
      console.error("Failed to fetch workflow:", error);
    } finally {
      setLoading(false);
    }
  };

  const executeWorkflow = async () => {
    if (!selectedWorkflowId) return;
    
    setLoading(true);
    setError("");
    try {
      const response = await apiClient.post(`/workflows/${selectedWorkflowId}/execute`, {
        input: userInput
      });
      setResults(response.data);
    } catch (error: unknown) {
      let errorMessage = "Failed to execute workflow";
      
      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (error && typeof error === 'object' && 'response' in error) {
        const apiError = error as { response?: { data?: { message?: string } } };
        errorMessage = apiError.response?.data?.message || errorMessage;
      }
      
      setError(errorMessage);
      console.error("Failed to execute workflow:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleWorkflowSelect = (workflowId: string) => {
    setSelectedWorkflowId(workflowId);
    setWorkflow(null);
    setResults({});
    setUserInput("");
    setError("");
    fetchWorkflow(workflowId);
  };

  const LoadingSpinner = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Workflow Manager</h1>
        
        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium">{error}</p>
              </div>
            </div>
          </div>
        )}
        
        {/* Fetch Workflows Button */}
        <div className="mb-6">
          <button
            onClick={fetchWorkflows}
            disabled={loading}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded border flex items-center"
          >
            {loading && <LoadingSpinner />}
            {loading ? "Loading..." : "Fetch Available Workflows"}
          </button>
        </div>

        {/* Workflow Selection */}
        {workflows.length > 0 && (
          <div className="border p-4 mb-6 rounded">
            <h2 className="text-xl font-semibold mb-4">Select a Workflow:</h2>
            <div className="grid gap-3">
              {workflows.map((wf) => (
                <div
                  key={wf.id}
                  className={`border p-3 rounded cursor-pointer transition-colors ${
                    selectedWorkflowId === wf.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                  onClick={() => handleWorkflowSelect(wf.id)}
                >
                  <h3 className="font-medium">{wf.name}</h3>
                  <p className="text-sm text-gray-600">
                    {wf.fields.length} field{wf.fields.length !== 1 ? 's' : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Workflow Display */}
        {workflow && (
          <div className="border p-4 mb-6 rounded">
            <h2 className="text-xl font-semibold mb-4">{workflow.name}</h2>
            <div className="space-y-3">
              <h3 className="text-lg font-medium">Fields:</h3>
              {workflow.fields.map((field) => (
                <div key={field.id} className="border p-3 rounded">
                  <h4 className="font-medium">{field.name}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    <strong>Prompt Template:</strong> {field.prompt.prompt_template}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* User Input Section */}
        <div className="mb-6">
          <label htmlFor="userInput" className="block text-sm font-medium mb-2">
            User Input:
          </label>
          <textarea
            id="userInput"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            className="w-full border p-4 rounded resize-vertical"
            rows={4}
            placeholder="Enter your input here..."
          />
        </div>

        {/* Execute Workflow Button */}
        <div className="mb-6">
          <button
            onClick={executeWorkflow}
            disabled={!userInput.trim() || !selectedWorkflowId || loading}
            className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded border flex items-center"
          >
            {loading && <LoadingSpinner />}
            {loading ? "Executing..." : "Execute Workflow"}
          </button>
        </div>

        {/* Results Display */}
        {Object.keys(results).length > 0 && (
          <div className="border p-4 rounded">
            <h3 className="text-lg font-medium mb-4">AI Output Results:</h3>
            <div className="space-y-3">
              {Object.entries(results).map(([fieldId, output]) => (
                <div key={fieldId} className="border p-3 rounded bg-gray-50">
                  <h4 className="font-medium text-sm text-gray-600 mb-2">Field ID: {fieldId}</h4>
                  <p className="whitespace-pre-wrap">{output}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
