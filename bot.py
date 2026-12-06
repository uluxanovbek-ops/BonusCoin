import asyncio
import os
from aiogram import Bot, Dispatcher, types
from aiogram.filters import CommandStart
from aiogram.types import InlineKeyboardMarkup, InlineKeyboardButton, WebAppInfo
from aiohttp import web

BOT_TOKEN = os.getenv("BOT_TOKEN", "")  
WEBAPP_URL = "https://" + "uluxanovbek-ops.github.io/BonusCoin/"
PHOTO_URL = "https://raw.githubusercontent.com" + "uluxanovbek-ops/BonusCoin/main/"
PHOTO_URL += "file_000000005ad482109484ba2b209f42b.png"

GUIDE_URL = "https://t.me/bonuscoine"

bot = Bot(token=BOT_TOKEN)
dp = Dispatcher()

@dp.message(CommandStart())
async def cmd_start(message: types.Message):
    await message.answer("✅ <b>Botga xush kelibsiz!</b>", parse_mode="HTML")

    kb = InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="🚀 Rekka chiqish", web_app=WebAppInfo(url=WEBAPP_URL))],
        [InlineKeyboardButton(text="❓ Bu qanday qilinadi?", url=GUIDE_URL)]
    ])

    caption = (
        "<blockquote>"
        "🔥 <b>Tekinga videolaringizni rekka chiqaring.</b>\n\n"
        "🎯 <i>Agar tushunmagan bo'lsangiz, bu qanday qilinadi tugmasini bosib videoni ko'ring.</i>\n\n"
        "🍾 <i>Shuningdek, sariq B coin ishlashingiz va barcha ijtimoiy tarmoqlarda bepul faollik oshirishingiz mumkin.</i>"
        "</blockquote>"
    )

    try:
        await message.answer_photo(photo=PHOTO_URL, caption=caption, parse_mode="HTML", reply_markup=kb)
    except Exception:
        await message.answer(text=caption, parse_mode="HTML", reply_markup=kb)

async def ping(request):
    return web.Response(text="Bot ishlayapti!")

async def main():
    app = web.Application()
    app.router.add_get("/", ping)
    runner = web.AppRunner(app)
    await runner.setup()
    await web.TCPSite(runner, "0.0.0.0", int(os.getenv("PORT", 8080))).start()
    await bot.delete_webhook(drop_pending_updates=True)
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())
    
  
