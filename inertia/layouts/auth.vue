<template>
  <div class="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
    <div class="flex items-center justify-center py-12">
      <div class="mx-auto grid w-[350px] gap-6">
        <slot />
      </div>
    </div>
    <div class="hidden lg:block bg-black">
      <div class="flex items-center justify-center h-full text-white">
        <div class="">
          <h1 class="text-4xl font-bold"><span class="mr-2">
            <i class="inline-block w-8 h-8 mb-2 pi pi-book" style="font-size: 2rem"></i>
            </span>Recontentit</h1>
          <p class="text-sm text-white italic">"Unleash your brand’s voice—AI-powered content, crafted for impact."</p>
        </div>
      </div>
    </div>
  </div>
</template>
