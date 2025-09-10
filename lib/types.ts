export interface Workflow {
  id: string;
  name: string;
  fields: Array<{
    id: string;
    name: string;
    prompt: {
      prompt_template: string;
    };
  }>;
}
