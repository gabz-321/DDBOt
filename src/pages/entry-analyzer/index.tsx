import React, { useState } from 'react';
import { observer } from 'mobx-react-lite';
import './entry-analyzer.scss';

interface Candlestick {
    id: string;
    open: number;
    close: number;
    high: number;
    low: number;
    isGreen: boolean;
}

const EntryAnalyzer = observer(() => {
    const [candlesticks] = useState<Candlestick[]>([
        {
            id: '1',
            open: 100,
            close: 110,
            high: 115,
            low: 98,
            isGreen: true,
        },
        {
            id: '2',
            open: 110,
            close: 105,
            high: 112,
            low: 102,
            isGreen: false,
        },
        {
            id: '3',
            open: 105,
            close: 120,
            high: 122,
            low: 103,
            isGreen: true,
        },
        {
            id: '4',
            open: 120,
            close: 115,
            high: 121,
            low: 113,
            isGreen: false,
        },
        {
            id: '5',
            open: 115,
            close: 125,
            high: 126,
            low: 114,
            isGreen: true,
        },
    ]);

    const minPrice = 95;
    const maxPrice = 130;
    const range = maxPrice - minPrice;

    const renderCandlestick = (candle: Candlestick, index: number) => {
        const width = 60;
        const height = 300;

        const getYPosition = (price: number) => {
            return height - ((price - minPrice) / range) * height;
        };

        const openY = getYPosition(candle.open);
        const closeY = getYPosition(candle.close);
        const highY = getYPosition(candle.high);
        const lowY = getYPosition(candle.low);

        const bodyTop = Math.min(openY, closeY);
        const bodyHeight = Math.abs(closeY - openY) || 2;
        const wickX = width / 2;

        const candleColor = candle.isGreen ? '#22C55E' : '#EF4444';

        return (
            <g key={candle.id} transform={`translate(${index * 80 + 20}, 50)`}>
                {/* Wick (high-low) */}
                <line x1={wickX} y1={highY} x2={wickX} y2={lowY} stroke={candleColor} strokeWidth='2' />

                {/* Body (open-close) */}
                <rect
                    x={width / 2 - 15}
                    y={bodyTop}
                    width='30'
                    height={bodyHeight}
                    fill={candleColor}
                    stroke={candleColor}
                    strokeWidth='1'
                />
            </g>
        );
    };

    return (
        <div className='entry-analyzer'>
            {/* Background with skull and helmet */}
            <div className='entry-analyzer__background'>
                <img
                    src='/skull-helmet.jpg'
                    alt='Skull with helmet trading background'
                    className='entry-analyzer__background-image'
                />
                <div className='entry-analyzer__overlay' />
            </div>

            {/* Content */}
            <div className='entry-analyzer__content'>
                <div className='entry-analyzer__header'>
                    <h1 className='entry-analyzer__title'>Entry Analyzer</h1>
                    <p className='entry-analyzer__subtitle'>
                        Analyze trading entry points with real-time candlestick patterns
                    </p>
                </div>

                {/* Chart Container */}
                <div className='entry-analyzer__chart-container'>
                    <div className='entry-analyzer__chart'>
                        <svg width='100%' height='400' viewBox='0 0 500 400' preserveAspectRatio='xMidYMid meet'>
                            {/* Y-axis labels */}
                            <g className='entry-analyzer__y-axis'>
                                <text x='10' y='65' className='entry-analyzer__axis-label'>
                                    ${maxPrice}
                                </text>
                                <text x='10' y='215' className='entry-analyzer__axis-label'>
                                    ${(minPrice + maxPrice) / 2}
                                </text>
                                <text x='10' y='365' className='entry-analyzer__axis-label'>
                                    ${minPrice}
                                </text>
                            </g>

                            {/* Candlesticks */}
                            {candlesticks.map((candle, index) => renderCandlestick(candle, index))}
                        </svg>
                    </div>

                    {/* Stats Panel */}
                    <div className='entry-analyzer__stats'>
                        <div className='entry-analyzer__stat-item entry-analyzer__stat-item--green'>
                            <span className='entry-analyzer__stat-label'>Bullish Signals</span>
                            <span className='entry-analyzer__stat-value'>3</span>
                        </div>
                        <div className='entry-analyzer__stat-item entry-analyzer__stat-item--red'>
                            <span className='entry-analyzer__stat-label'>Bearish Signals</span>
                            <span className='entry-analyzer__stat-value'>2</span>
                        </div>
                        <div className='entry-analyzer__stat-item entry-analyzer__stat-item--neutral'>
                            <span className='entry-analyzer__stat-label'>Current Price</span>
                            <span className='entry-analyzer__stat-value'>$125.00</span>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className='entry-analyzer__actions'>
                    <button className='entry-analyzer__button entry-analyzer__button--primary'>Analyze Entry</button>
                    <button className='entry-analyzer__button entry-analyzer__button--secondary'>View History</button>
                </div>
            </div>
        </div>
    );
});

export default EntryAnalyzer;
