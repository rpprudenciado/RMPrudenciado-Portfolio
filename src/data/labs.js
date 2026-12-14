/*
PROGRAM NAME: labs.js
DESCRIPTION: Arduino embedded hardware gallery items and branch links.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
================================================================================
*/
import pwmDimmerImg from '../assets/02-pwm-led-dimmer.jpg';
import photoresistorImg from '../assets/03-photoresistor-sensor.jpg';
import dht11LcdImg from '../assets/05-dht11-temp-humidity-lcd.jpg';
import dcMotorPotImg from '../assets/06-dc-motor-potentiometer.jpg';

export const HARDWARE_LABS = [
  {
    id: 'lab-02',
    code: 'LAB 02',
    title: 'PWM LED Dimmer',
    pins: 'A0 (Potentiometer) -> D6 (PWM ~)',
    summary:
      'Samples a 10-bit analog potentiometer (0-1023), logs telemetry at 9600 baud, and scales duty cycle (potVal / 4) to dim an LED smoothly.',
    image: pwmDimmerImg,
    branchUrl:
      'https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs/tree/Feature/Lab02-PwmLedDimmer',
  },
  {
    id: 'lab-03',
    code: 'LAB 03',
    title: 'Photoresistor (LDR) Light Sensor',
    pins: 'A5 (LDR + 10kΩ) -> D12, D8 LEDs',
    summary:
      'Reads ambient light intensity through a voltage divider every 1000 ms and switches dual indicator LEDs across three brightness thresholds.',
    image: photoresistorImg,
    branchUrl:
      'https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs/tree/Feature/Lab03-PhotoresistorSensor',
  },
  {
    id: 'lab-05',
    code: 'LAB 05',
    title: 'DHT11 Temperature & Humidity LCD',
    pins: 'D2 / D12 (DHT11) -> I2C 0x27 LCD',
    summary:
      'Streams Celsius temperature and relative humidity onto a 16x2 I2C LCD, filters invalid reads, and tracks session min/max using custom LCD arrow glyphs.',
    image: dht11LcdImg,
    branchUrl:
      'https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs/tree/Feature/Lab05-Dht11TempHumidityLcd',
  },
  {
    id: 'lab-06',
    code: 'LAB 06',
    title: 'DC Motor Speed Control (L293D)',
    pins: 'A0 (Pot) -> D3 (PWM), D4 (L293D)',
    summary:
      'Maps analog potentiometer input (0-1023) via map() into 0-255 PWM motor speed through an L293D driver with common ground isolation.',
    image: dcMotorPotImg,
    branchUrl:
      'https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs/tree/Feature/Lab06-DcMotorControl',
  },
];
