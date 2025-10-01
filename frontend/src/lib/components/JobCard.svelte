<script lang="ts">
  export let job: {
    id: number;
    title: string;
    company: string;
    location: string;
    salary?: string;
    description: string;
  };
  export let isActive: boolean = false;
  export let onSelect: (job: any) => void;
</script>

<div
  class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border {isActive ? 'border-blue-500 border-2' : 'border-gray-200 dark:border-gray-700'} cursor-pointer hover:shadow-lg transition-shadow duration-200"
  on:click={() => onSelect(job)}
>
  <div class="flex justify-between items-start">
    <h3 class="text-2xl font-bold text-gray-800 dark:text-white flex-1">{job.title}</h3>
    <button class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 ml-2">
      <!-- Bookmark icon -->
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
      </svg>
    </button>
  </div>

  <p class="text-gray-600 dark:text-gray-400 mt-1">{job.company}</p>
  <p class="text-gray-600 dark:text-gray-400">{job.location}</p>

  <div class="flex flex-wrap gap-2 mt-3">
    {#if job.salary}
      <span class="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm">{job.salary}</span>
    {/if}
    <!-- Add more tags as needed, e.g., remote, full-time, etc. -->
    <span class="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm">Full-time</span>
  </div>

  <button class="mt-4 bg-transparent text-blue-600 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700 px-4 py-2 rounded flex items-center transition-colors duration-200">
    <!-- Airplane icon -->
    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
    </svg>
    Easy Apply
  </button>
</div>