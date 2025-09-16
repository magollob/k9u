"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Check, Star, ShoppingCart, Truck, Shield, Clock, Users, Sparkles } from "lucide-react"

export default function CheckoutPage() {
  const [selectedModel, setSelectedModel] = useState("airpods-4th-gen")
  const [visitCount, setVisitCount] = useState(0)

  // Função para calcular visitas baseado no horário
  const getVisitCount = () => {
    const now = new Date()
    const hour = now.getHours()
    const minute = now.getMinutes()
    const dayProgress = (hour * 60 + minute) / (24 * 60)
    const minVisits = 30
    const maxVisits = 300
    return Math.floor(minVisits + (maxVisits - minVisits) * dayProgress)
  }

  // Atualizar contador de visitas a cada minuto
  useEffect(() => {
    setVisitCount(getVisitCount())
    const interval = setInterval(() => {
      setVisitCount(getVisitCount())
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  const models = [
    {
      id: "airpods-4th-gen",
      name: "AirPods 4ª Geração",
      price: "R$ 125,00",
      originalPrice: "R$ 199,00",
      image: "/images/airpods-4th-gen.png",
      features: ["Áudio Espacial", "Bateria até 5d", "Resistente à água", "Controle por toque"],
      available: true,
      popular: true,
    },
    {
      id: "airpods-pro",
      name: "AirPods Pro",
      price: "R$ 149,00",
      originalPrice: "R$ 249,00",
      image: "/images/airpods-pro.png",
      features: ["Cancelamento de ruído", "Modo transparência", "Bateria até 5d", "Estojo MagSafe"],
      available: false,
      popular: false,
    },
  ]

  const selectedModelData = models.find((model) => model.id === selectedModel)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Professional Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-4 md:p-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center text-gray-300 hover:text-white transition-colors duration-200">
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span className="text-sm md:text-base">Voltar</span>
          </Link>

          <div className="flex items-center">
            <Image
              src="/smart-ilha-logo-oficial.png"
              alt="Smart Ilha Logo"
              width={120}
              height={40}
              className="h-8 md:h-10 w-auto"
              priority
            />
          </div>

          <div className="w-16"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Product Selection */}
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Escolha seu modelo</h1>
              <p className="text-gray-300 text-sm md:text-base">
                Selecione o modelo que melhor se adapta às suas necessidades
              </p>
            </div>

            {/* Model Selection */}
            <div className="space-y-4">
              {models.map((model) => (
                <Card
                  key={model.id}
                  className={`cursor-pointer transition-all duration-300 ${
                    selectedModel === model.id
                      ? "border-orange-500 bg-gray-800/80 shadow-orange-500/20"
                      : model.available
                        ? "border-gray-700 bg-gray-800/60 hover:border-gray-600"
                        : "border-red-500/50 bg-gray-800/40 opacity-60"
                  } ${!model.available ? "cursor-not-allowed" : ""}`}
                  onClick={() => model.available && setSelectedModel(model.id)}
                >
                  <CardContent className="p-4 md:p-6">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <Image
                          src={model.image || "/placeholder.svg"}
                          alt={model.name}
                          width={80}
                          height={80}
                          className="w-16 h-16 md:w-20 md:h-20 object-contain"
                        />
                        {model.popular && model.available && (
                          <Badge className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs">Popular</Badge>
                        )}
                        {!model.available && (
                          <div className="absolute inset-0 bg-red-500/20 rounded-lg flex items-center justify-center">
                            <span className="text-red-400 text-xs font-semibold">Indisponível</span>
                          </div>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-white font-semibold text-base md:text-lg">{model.name}</h3>
                          <div className="text-right">
                            <div className="text-orange-400 font-bold text-lg md:text-xl">{model.price}</div>
                            <div className="text-gray-500 line-through text-sm">{model.originalPrice}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs md:text-sm text-gray-300">
                          {model.features.map((feature, index) => (
                            <div key={index} className="flex items-center">
                              <Check className="w-3 h-3 text-orange-400 mr-1 flex-shrink-0" />
                              <span className="truncate">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex-shrink-0">
                        <div
                          className={`w-5 h-5 rounded-full border-2 ${
                            selectedModel === model.id
                              ? "border-orange-500 bg-orange-500"
                              : "border-gray-400 bg-transparent"
                          }`}
                        >
                          {selectedModel === model.id && <Check className="w-3 h-3 text-white m-0.5" />}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Features Highlight */}
            <Card className="bg-gray-800/60 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Sparkles className="w-5 h-5 text-orange-400 mr-2" />
                  Por que escolher nossos AirPods?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center text-gray-300 text-sm">
                  <Shield className="w-4 h-4 text-orange-400 mr-3 flex-shrink-0" />
                  <span>Garantia de 90 dias</span>
                </div>
                <div className="flex items-center text-gray-300 text-sm">
                  <Truck className="w-4 h-4 text-orange-400 mr-3 flex-shrink-0" />
                  <span>Entrega rápida via Motoboy ou Sedex. </span>
                </div>
                <div className="flex items-center text-gray-300 text-sm">
                  <Clock className="w-4 h-4 text-orange-400 mr-3 flex-shrink-0" />
                  <span>Suporte técnico especializado</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Order Summary */}
          <div className="space-y-6">
            <Card className="bg-gray-800/80 border-gray-700 sticky top-6">
              <CardHeader>
                <CardTitle className="text-white text-xl">Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {selectedModelData && (
                  <>
                    <div className="flex items-center space-x-4">
                      <Image
                        src={selectedModelData.image || "/placeholder.svg"}
                        alt={selectedModelData.name}
                        width={80}
                        height={80}
                        className="w-20 h-20 object-contain bg-gray-700/50 rounded-lg p-2"
                      />
                      <div className="flex-1">
                        <h3 className="text-white font-semibold">{selectedModelData.name}</h3>
                        <p className="text-gray-400 text-sm">Quantidade: 1</p>
                      </div>
                      <div className="text-right">
                        <div className="text-orange-400 font-bold text-lg">{selectedModelData.price}</div>
                        <div className="text-gray-500 line-through text-sm">{selectedModelData.originalPrice}</div>
                      </div>
                    </div>

                    <Separator className="bg-gray-700" />

                    <div className="space-y-2">
                      <div className="flex justify-between text-gray-300">
                        <span>Subtotal</span>
                        <span>{selectedModelData.price}</span>
                      </div>
                      <div className="flex justify-between text-gray-300">
                        <span>Frete</span>
                        <span className="text-green-400">Grátis</span>
                      </div>
                      <Separator className="bg-gray-700" />
                      <div className="flex justify-between text-white font-bold text-lg">
                        <span>Total</span>
                        <span className="text-orange-400">{selectedModelData.price}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Botão Principal com Fundo Especial */}
                      <div className="relative group">
                        {/* Fundo animado com gradiente */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 via-orange-500 to-red-500 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>

                        {/* Fundo secundário para profundidade */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl group-hover:opacity-75 transition duration-300"></div>

                        {/* Botão principal */}
                        <Button
                          size="lg"
                          className="relative bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-4 rounded-xl text-lg shadow-lg transition-all duration-300 hover:scale-105 w-full border-0 group-hover:shadow-orange-500/50 group-hover:shadow-2xl"
                          asChild
                          disabled={!selectedModelData.available}
                        >
                          <Link
                            href="https://checkout.infinitepay.io/smartilha?items=[{%22name%22:%22Fone+AirPods+4ª+Geração%22,%22price%22:12500,%22quantity%22:1}]&redirect_url=https://smartilha.com.br/"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ShoppingCart className="mr-3 w-6 h-6" />
                            <span className="font-bold">COMPRAR AGORA</span>
                          </Link>
                        </Button>

                        {/* Partículas flutuantes */}
                        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                          <div className="absolute top-2 left-4 w-1 h-1 bg-white rounded-full opacity-60 animate-ping"></div>
                          <div
                            className="absolute top-4 right-6 w-1 h-1 bg-white rounded-full opacity-40 animate-ping"
                            style={{ animationDelay: "0.5s" }}
                          ></div>
                          <div
                            className="absolute bottom-3 left-8 w-1 h-1 bg-white rounded-full opacity-50 animate-ping"
                            style={{ animationDelay: "1s" }}
                          ></div>
                          <div
                            className="absolute bottom-2 right-4 w-1 h-1 bg-white rounded-full opacity-30 animate-ping"
                            style={{ animationDelay: "1.5s" }}
                          ></div>
                        </div>
                      </div>

                      <p className="text-center text-gray-400 text-xs">🔒 Pagamento seguro via InfinitePay</p>
                    </div>

                    {/* Trust Badges */}
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="bg-gray-700/50 rounded-lg p-3">
                        <Shield className="w-6 h-6 text-orange-400 mx-auto mb-1" />
                        <span className="text-xs text-gray-300">Garantia</span>
                      </div>
                      <div className="bg-gray-700/50 rounded-lg p-3">
                        <Truck className="w-6 h-6 text-orange-400 mx-auto mb-1" />
                        <span className="text-xs text-gray-300">Entrega</span>
                      </div>
                      <div className="bg-gray-700/50 rounded-lg p-3">
                        <Star className="w-6 h-6 text-orange-400 mx-auto mb-1" />
                        <span className="text-xs text-gray-300">Qualidade</span>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Social Proof */}
            <Card className="bg-gray-800/60 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-orange-400" />
                    <span className="text-white font-semibold">{visitCount.toLocaleString()}</span>
                    <span className="text-gray-300 text-sm">pessoas visitaram hoje</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
