const products = [
  {
    id: 1,
    name: "Mouse",
    price: 550,
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQCMPTIbeusaULBSeOPh9FbII7fOP7r9APtRSDGaBP5JAoL2M5OmWvNDmMmYKiSZrEUYLwJ84h8rC2IRhcVNa8GjD5p0Woy1RXvuJpLGxvq"
  },
  {
    id: 2,
    name: "Laptop",
    price: 55000,
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSkI5T9mzIvrEfwBna2WWZ62ULeod9Ylfx_Y9jPZWzJHjqTjZb3cJR5c2AQKoSyCsCUyoFMf1Ejsj2huJRylnPU1FN6ZMj6EQ"
  },
  {
    id: 3,
    name: "Headphones",
    price: 1199,
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTekhT1ZoddeAW5xWmVg4UiGBK34mKFpJRiMgTwjVfYLLOw8pSSB0vpnaHq2FwCfGShAgL8dc2Vwt8dRH9ePq93fz75uR7pwO43rrDI62OLx2nfhKUzYlvidw"
  },
  {
    id: 4,
    name: "Keyboard",
    price: 1299,
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSgeM9ExlRli3uAd5HeGK6JgU4XE9jzzD2iX05yEmCb39Tzq82jgziwi6Bl9sRyq1S7yIkR9PS7WnGDpkRZHCkDOQwzbUs5ekDycQZGO31va-iwDCCpfOjQ"
  },
  {
    id: 5,
    name: "Laptop",
    price: 49990,
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSK7XAMBdk4LqhFsYmTPBJlI9xLfRj0P7QsDOxcPJuQthau5WUOUHV7AZU-beFVy9vfTV5ER4tUpQZvTNXBThZVouL5IjqlAA"
  },
  {
    id: 6,
    name: "Adaptor",
    price: 699,
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRk8SamWpYuw2ydf3q3GXkuFa_H3EbVqyqadU68e7WL-EgFVi3DYh-QXE69O5mFfvk8nj62tqow3TygMEP1L7r67Yjnt8WKmqdP8XdRYdlubDFV0Dn_DfCCoA"
  },
  {
    id: 7,
    name: "USB Portal",
    price: 549,
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSv3IfdTy2jKC8phM5l98xi25UczVKbvqJ9fWNFx8TTxPNRJPN-ULslE5UvUWLnSjDX7cQruWLIDpw7Dzw7aqgVv4kWZdzLR94nYSePmtpwzw1GL59JTnG8"
  },
  {
    id: 8,
    name: "Smart Watch",
    price: 1199,
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQHjqrJRdAnlAwXiQJlG-lj_UteFK_jQyeGi8de1M287BbXrM9NtroVzaxXiBTxPinU5vZCe7hqkM_Dmf5UwzSxcmXwWdVJzyFyHWzHIvT7FPhYsLbP_0e9ng"
  },
  {
    id: 9,
    name: "LED Projector",
    price: 2000,
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcReCnBhpqJGbJzHfsGtXhE_jpfPc9S7rWEOzIhF_hbGxQ4bihtF0_ztRg_-2AgXsgsi66J_45fdFFkJH90hJkzaSGof6henJ_TE9Q01NGdGRPUOwgNFKMvd"
  },
  {
    id: 10,
    name: "Pendrive",
    price: 549,
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRv-Dw1w5Uiv4nfeWnCSaMM9zaYOGotCD0OJkT7pZPmVcVmyijYCsu0KR8uFuBPtcJRQLL6pdCt_SR4-Nv9IpdT4ZjkmiGAEqLHh3-HhdqBREd4IXrIupn51w"
  },
  {
    id: 11,
    name: "Neckband",
    price: 1049,
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTEVAgyUJlp67f7E2Fhuc3U2A_rPf8N7HawyFpmPUEmAu9ka437nlw5JqB6NDsGSPTJlZvCI6kPkBkDjYDJXN6SnXJ9fVKKYPBFqe8CcqW0uVmdPVRO9gP69gg"
  },
  {
    id: 12,
    name: "OTG",
    price: 2000,
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ-VP1yUNemvRAoBo3S4FoV0RqMaRfPPzK6LPLhYZrdlLt2WdHoYigl5asM6O764hi-fQPfFcLwmAoPsKorKOo7TdZkeyA3UECCHBYVNMW_FRvC-JWqN-vcmlk"
  },
  {
    id: 13,
    name: "Induction Stove",
    price: 2499,
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTXLyDisYiiotVmfIxHR_qDbicMNqh0XSiUxtiRQDqR3dZ9iUDU-ULCkjccNxN9iEnhDXIWRCjpjC6K82aE09vWkLcWJKDS"
  },
  {
    id: 14,
    name: "Earbuds",
    price: 899,
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT0wUN11Zty9hKMKND1EzEuVlROySFO9-KLYq8g3KFGCUWkKYpRIaHKsH83UJOBYDcVnhQmhirFNgklV28YfYj3QV4Jk0DtdKvNMYMj3ZRx2OZ488c1Qjei"
  },
  {
    id: 15,
    name: "Headphones",
    price: 2000,
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRSmJobvogMUfkcyzgEHF_w6hAijuYnE-XQ2ywyXOUJAQJ0zJR15pyllXWrBDuR0uoaFJLdu9iNjJDTaUTjgHQl661X4_hM"
  },
  {
    id: 16,
    name: "Apple iphone 12",
    price: 24900,
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRWsVksnN6F4_Jx7nArZwiQrXsnfd6hsuKko2-9mnedrM5ck0cwMN-QXJM13nkv7NeNmoybhuEeJ59XmltrY01VfBpFUeqt65aZv14is7a5PsnnrbmcLXNq"
  },
  {
    id: 17,
    name: "Laptop",
    price: 91990,
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSfo_r3F8CQmJfynkQhw8oIrbnbZh7fnjryOBOJ1LmGV6j1ZsmxrgcyIxltGvRSCJ_sBwoZjZbtTo96FgduOmAQA1C3oyYXNW2yE8KBw22PVStiWXZSUaKPiOg"
  },
  {
    id: 18,
    name: "Gaming Headphone",
    price: 888,
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQPst1pfFP0kP1e_8qXz8CqevN0FCXYUf7xT62oAeWavgNVb_dkoans2smQJSuWVacDTgW0bHEF1Mbxb7B2AQ5eTE9lB01CbZGtMzCIDPenDClNZsu1sZp1"
  }
];

export default products;