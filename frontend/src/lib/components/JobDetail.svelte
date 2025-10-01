<script lang="ts">
  export let job: {
    id: number;
    title: string;
    company: string;
    location: string;
    salary?: string;
    description: string;
    requirements?: string;
  } | null = null;
</script>

{#if job}
  <div class="h-full overflow-y-auto">
    <!-- Job Title Section -->
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">{job.title}</h1>
      <div class="flex items-center mb-2">
        <a href="#" class="text-blue-600 dark:text-blue-400 hover:underline mr-2">{job.company}</a>
        <span class="text-gray-400">•</span>
        <span class="text-gray-600 dark:text-gray-400 ml-2">4.5</span>
        <svg class="w-4 h-4 text-yellow-400 ml-1" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
        </svg>
      </div>
      <p class="text-gray-600 dark:text-gray-400 mb-2">{job.location}</p>
      {#if job.salary}
        <p class="text-green-600 dark:text-green-400 font-medium mb-4">{job.salary}</p>
      {/if}
      <div class="flex gap-2">
        <button class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200">
          Apply now
        </button>
        <button class="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg transition-colors duration-200">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
          </svg>
        </button>
        <button class="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg transition-colors duration-200">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Job Details Section -->
    <details class="mb-6" open>
      <summary class="text-2xl font-bold text-gray-900 dark:text-white mb-4 cursor-pointer list-none">
        Job details
        <svg class="w-5 h-5 inline ml-2 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </summary>
      <div class="mb-4">
        <div class="flex items-center mb-2">
          <svg class="w-6 h-6 text-gray-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
          </svg>
          <span class="font-semibold text-gray-900 dark:text-white">Pay</span>
        </div>
        <div class="ml-9">
          {#if job.salary}
            <p class="text-gray-700 dark:text-gray-300">{job.salary}</p>
          {:else}
            <p class="text-gray-700 dark:text-gray-300">Salary not specified</p>
          {/if}
        </div>
      </div>
      <div class="mb-4">
        <div class="flex items-center mb-2">
          <svg class="w-6 h-6 text-gray-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
          </svg>
          <span class="font-semibold text-gray-900 dark:text-white">Job type</span>
        </div>
        <div class="ml-9">
          <p class="text-gray-700 dark:text-gray-300">Full-time</p>
        </div>
      </div>
    </details>

    <!-- Location Section -->
    <details class="mb-6" open>
      <summary class="text-2xl font-bold text-gray-900 dark:text-white mb-4 cursor-pointer list-none">
        Location
        <svg class="w-5 h-5 inline ml-2 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </summary>
      <p class="text-gray-700 dark:text-gray-300">{job.location}</p>
    </details>

    <!-- Full Job Description Section -->
    <details class="mb-6" open>
      <summary class="text-2xl font-bold text-gray-900 dark:text-white mb-4 cursor-pointer list-none">
        Full job description
        <svg class="w-5 h-5 inline ml-2 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </summary>
      <div class="text-gray-700 dark:text-gray-300 whitespace-pre-line">
        {job.description}
      </div>
      {#if job.requirements}
        <div class="mt-4">
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Requirements</h3>
          <div class="text-gray-700 dark:text-gray-300 whitespace-pre-line">
            {job.requirements}
          </div>
        </div>
      {/if}
    </details>

    <!-- Report Section -->
    <details class="mb-6">
      <summary class="text-2xl font-bold text-gray-900 dark:text-white mb-4 cursor-pointer list-none">
        Report job
        <svg class="w-5 h-5 inline ml-2 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </summary>
      <button class="text-blue-600 dark:text-blue-400 hover:underline">
        Report this job
      </button>
    </details>
  </div>
{:else}
  <div class="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
    <p>Select a job to view details</p>
  </div>
{/if}