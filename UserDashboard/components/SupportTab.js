import React from 'react';
import Box from '@mui/material/Box';

const SupportTab = () => {
  return (
    <Box className="support-tab" sx={{ width: '100%' }}>
      {/* card sized responsively: 775px wide on md with ~278px height; padding-top 20px, no border-radius */}
      <Box
        sx={{
          bgcolor: '#fff',
          borderRadius: 0,
          boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
          pt: '20px',
          pb: '20px',
          px: '20px',
          width: '100%',
          maxWidth: { xs: '100%', md: 775 },
          mx: 'auto',
          minHeight: { md: 278 },
          height: '100%',
          boxSizing: 'border-box',
        }}
      >
        <h3 className="hide-mobile-tab text-lg font-semibold mb-4">Contact Us</h3>

        <Box component="ul" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box component="li" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 3, py: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flex: 1 }}>
              <a href="https://api.whatsapp.com/send/?phone=919359753816&text=Hi" target="_blank" rel="noreferrer" className="flex items-center gap-3 no-underline" aria-label="Chat on WhatsApp">
                <div className="w-10 h-10 flex items-center justify-center rounded-full" style={{ background: '#E6F9ED' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="33" height="34" viewBox="0 0 33 34" fill="none">
                  <g clipPath="url(#clip0_1250_3817_suptab)">
                    <path d="M0.704307 16.7965C0.703533 19.6532 1.43366 22.4425 2.82198 24.9011L0.571533 33.3012L8.98035 31.0471C11.3061 32.3415 13.912 33.0198 16.56 33.0199H16.567C25.3088 33.0199 32.4248 25.7478 32.4285 16.8093C32.4302 12.478 30.7817 8.40512 27.7867 5.3409C24.7922 2.27695 20.8097 0.588677 16.5664 0.5867C7.82354 0.5867 0.708045 7.85848 0.704436 16.7965" fill="url(#paint0_linear_1250_3817_suptab)"></path>
                    <path d="M0.13793 16.7913C0.137027 19.7507 0.89332 22.6398 2.33114 25.1864L0 33.8876L8.71032 31.5528C11.1103 32.8905 13.8124 33.5958 16.562 33.5969H16.5691C25.6245 33.5969 32.9961 26.0631 33 16.8047C33.0015 12.3178 31.2938 8.09846 28.1918 4.92447C25.0894 1.75087 20.9644 0.00184496 16.5691 0C7.51214 0 0.141539 7.53271 0.13793 16.7913ZM5.32525 24.7478L5.00002 24.22C3.63284 21.9976 2.91122 19.4294 2.91225 16.7923C2.91509 9.09685 9.04123 2.83597 16.5743 2.83597C20.2223 2.83755 23.6507 4.29138 26.2293 6.92915C28.8078 9.56718 30.2267 13.0739 30.2258 16.8036C30.2225 24.4991 24.0962 30.7608 16.5691 30.7608H16.5637C14.1128 30.7595 11.7091 30.0866 9.6128 28.815L9.11393 28.5126L3.94505 29.898L5.32525 24.7478Z" fill="url(#paint1_linear_1250_3817_suptab)"></path>
                    <path d="M12.4625 9.77144C12.1549 9.07259 11.8313 9.05849 11.5388 9.04623C11.2993 9.03569 11.0255 9.03648 10.7519 9.03648C10.4781 9.03648 10.0333 9.14178 9.65726 9.56151C9.28086 9.98163 8.22021 10.9969 8.22021 13.0618C8.22021 15.1268 9.69142 17.1224 9.89651 17.4027C10.1019 17.6825 12.7367 22.0556 16.9097 23.7379C20.3777 25.136 21.0835 24.8579 21.8362 24.7878C22.589 24.718 24.2653 23.7728 24.6073 22.7928C24.9495 21.8128 24.9495 20.9729 24.8469 20.7973C24.7443 20.6224 24.4705 20.5174 24.06 20.3076C23.6493 20.0977 21.6308 19.0823 21.2546 18.9422C20.8782 18.8023 20.6045 18.7324 20.3307 19.1527C20.0569 19.5723 19.2707 20.5174 19.0311 20.7973C18.7917 21.0779 18.552 21.1128 18.1416 20.9029C17.7308 20.6923 16.4086 20.2496 14.8399 18.8199C13.6195 17.7074 12.7955 16.3336 12.556 15.9133C12.3165 15.4937 12.5303 15.2663 12.7362 15.0571C12.9207 14.8691 13.1469 14.567 13.3524 14.322C13.5571 14.0769 13.6254 13.902 13.7623 13.6221C13.8993 13.342 13.8307 13.0968 13.7283 12.8869C13.6254 12.677 12.8276 10.6013 12.4625 9.77144Z" fill="white"></path>
                  </g>
                  <defs>
                    <linearGradient id="paint0_linear_1250_3817_suptab" x1="1593.42" y1="3272.03" x2="1593.42" y2="0.5867" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#1FAF38"></stop>
                      <stop offset="1" stopColor="#60D669"></stop>
                    </linearGradient>
                    <linearGradient id="paint1_linear_1250_3817_suptab" x1="1650" y1="3388.76" x2="1650" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#F9F9F9"></stop>
                      <stop offset="1" stopColor="white"></stop>
                    </linearGradient>
                    <clipPath id="clip0_1250_3817_suptab">
                      <rect width="33" height="34" fill="white"></rect>
                    </clipPath>
                  </defs>
                </svg>
              </div>

              <div className="flex-1">
                <div className="font-medium text-sm">Chat on WhatsApp</div>
                <div className="text-xs text-gray-500">Chat with us</div>
              </div>
              </a>
            </Box>

            <Box>
              <a href="https://api.whatsapp.com/send/?phone=919359753816&text=Hi" className="ml-2 inline-block">
                <button className="bg-[#6B538C] text-white px-4 py-2 rounded-full text-sm">Chat Now</button>
              </a>
            </Box>
          </Box>

          <Box component="li" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 3, py: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flex: 1 }}>
              <a href="mailto:admin@skinncube.com" className="flex items-center gap-3 no-underline" aria-label="Mail support">
                <div className="w-10 h-10 flex items-center justify-center rounded-full" style={{ background: '#FFF4E6' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="21" viewBox="0 0 28 21" fill="none">
                  <g clipPath="url(#clip0_1250_3824_suptab)">
                    <path d="M6.36366 20.8966V10.1344L3.00858 7.08092L0 5.38644V18.9974C0 20.0483 0.855859 20.8966 1.90914 20.8966H6.36366Z" fill="#4285F4"></path>
                    <path d="M21.6362 20.8966H26.0907C27.1472 20.8966 27.9999 20.0451 27.9999 18.9974V5.38655L24.5922 7.32736L21.6362 10.1344V20.8966Z" fill="#34A853"></path>
                    <path d="M6.36376 10.1344L5.90723 5.92929L6.36376 1.90458L14.0001 7.60222L21.6364 1.90458L22.1471 5.712L21.6364 10.1344L14.0001 15.832L6.36376 10.1344Z" fill="#EA4335"></path>
                    <path d="M21.6362 1.90458V10.1344L27.9999 5.38644V2.85415C27.9999 0.50552 25.3049 -0.833366 23.4182 0.575157L21.6362 1.90458Z" fill="#FBBC04"></path>
                    <path d="M0 5.38646L2.92677 7.57024L6.36366 10.1344V1.9046L4.58172 0.575177C2.69172 -0.833455 0 0.50554 0 2.85406V5.38646Z" fill="#C5221F"></path>
                  </g>
                  <defs>
                    <clipPath id="clip0_1250_3824_suptab">
                      <rect width="28" height="21" fill="white"></rect>
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">Mail us Now</div>
                <div className="text-xs text-gray-500">Send us an email</div>
              </div>
              </a>
            </Box>
            <Box>
              <a href="mailto:support@example.com" className="ml-2 inline-block">
                <button className="bg-[#6B538C] text-white px-4 py-2 rounded-full text-sm">Mail Now</button>
              </a>
            </Box>
          </Box>

          <Box component="li" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 3, py: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flex: 1 }}>
              <a href="tel:+916754376890" className="flex items-center gap-3 no-underline" aria-label="Call support">
                <div className="w-10 h-10 flex items-center justify-center rounded-full" style={{ background: '#E8F4FF' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M26.6 28C23.8222 28 21.0778 27.3947 18.3667 26.184C15.6556 24.9733 13.1889 23.2564 10.9667 21.0333C8.74445 18.8111 7.028 16.3444 5.81733 13.6333C4.60667 10.9222 4.00089 8.17778 4 5.4C4 5 4.13333 4.66667 4.4 4.4C4.66667 4.13333 5 4 5.4 4H10.8C11.1111 4 11.3889 4.10578 11.6333 4.31733C11.8778 4.52889 12.0222 4.77867 12.0667 5.06667L12.9333 9.73333C12.9778 10.0889 12.9667 10.3889 12.9 10.6333C12.8333 10.8778 12.7111 11.0889 12.5333 11.2667L9.3 14.5333C9.74444 15.3556 10.272 16.1498 10.8827 16.916C11.4933 17.6822 12.1658 18.4213 12.9 19.1333C13.5889 19.8222 14.3111 20.4613 15.0667 21.0507C15.8222 21.64 16.6222 22.1787 17.4667 22.6667L20.6 19.5333C20.8 19.3333 21.0613 19.1836 21.384 19.084C21.7067 18.9844 22.0231 18.9564 22.3333 19L26.9333 19.9333C27.2444 20.0222 27.5 20.1836 27.7 20.4173C27.9 20.6511 28 20.912 28 21.2V26.6C28 27 27.8667 27.3333 27.6 27.6C27.3333 27.8667 27 28 26.6 28Z" fill="#0DA8FF"></path>
                  </svg>
                </div>

                <div className="flex-1">
                  <div className="font-medium text-sm">Call us Now</div>
                  <div className="text-xs text-gray-500">Call our support</div>
                </div>
              </a>
            </Box>

            <Box>
              <a href="tel:+916754376890" className="ml-2 inline-block">
                <button className="bg-[#6B538C] text-white px-4 py-2 rounded-full text-sm">Call Now</button>
              </a>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default SupportTab;
