'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, type MotionValue } from 'framer-motion';
import {
  ArrowLeft,
  Backpack,
  BookOpen,
  Map as MapIcon,
  MessageSquare,
  Swords,
  Volume2,
  X,
} from 'lucide-react';
import { AdaSprite, PixelAvatar, PixelCreature } from '@/components/mundinho/PixelArt';
import { HabitatSprite, WorldPropSprite } from '@/components/mundinho/ScenerySprites';
import { PixelMeter } from '@/components/mundinho/PixelMeter';
import { AdaPortrait } from '@/components/mundinho/Portrait';
import { TouchStick } from '@/components/mundinho/TouchStick';
import { adventureAsset } from '@/components/mundinho/assets';
import { CREATURES, type Avatar } from '@/lib/mundinho/types';
import {
  GROUND_DEPTH,
  ROCKS,
  SCENERY,
  WORLD,
  WORLD_OBJECTS,
  worldDepth,
} from '@/lib/mundinho/world';
import { canChallengeCreature } from '@/lib/mundinho/rules';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import '@/components/mundinho/mundinho.css';
import '@/components/mundinho/world-ui.css';

const ASSET_BASE = '/assets/mundinho';
const noop = () => {};

export interface MundinhoWorldProps {
  avatar: Avatar;
  username: string;
  playerLevel: number;
  /** Player position in map pixels, driven by the scene clock. */
  x: MotionValue<number>;
  y: MotionValue<number>;
  direction: 'down' | 'right' | 'up' | 'left';
  walking: boolean;
  /** Player is close enough to Ada for the action button to offer "Interagir". */
  atGuide: boolean;
  /** Shows Ada's dialogue panel over the clearing. */
  dialogue: boolean;
}

/**
 * Projection of `World` (the Mundinho clearing): the same HUD, tilemap,
 * sprites, entities and controls, driven by a pose supplied by the
 * walkthrough instead of keyboard/touch input and a simulation loop.
 * Camera and player move with transforms only.
 */
export function MundinhoWorld({
  avatar,
  username,
  playerLevel,
  x,
  y,
  direction,
  walking,
  atGuide,
  dialogue,
}: MundinhoWorldProps) {
  const { text } = useLocalizedText();
  const viewport = useRef<HTMLDivElement>(null);
  const width = useMotionValue(800);
  const height = useMotionValue(480);
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      width.set(element.clientWidth);
      height.set(element.clientHeight);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [width, height]);

  // Camera math copied from World: follow the player, never show past the map edge.
  const camera = useTransform([x, y, width, height], ([px, py, w, h]: number[]) => {
    const scale = Math.max(0.85, Math.min(1.2, w / 850));
    const tx =
      WORLD.width * scale < w
        ? (w - WORLD.width * scale) / 2
        : Math.min(0, Math.max(w - WORLD.width * scale, w / 2 - px * scale));
    const ty =
      WORLD.height * scale < h
        ? (h - WORLD.height * scale) / 2
        : Math.min(0, Math.max(h - WORLD.height * scale, h / 2 - py * scale));
    return `translate(${tx}px, ${ty}px) scale(${scale})`;
  });
  const depth = useTransform(y, (py) => worldDepth(py));

  const objectLabel: Record<string, string> = {
    guide: text('Ada (Guia)', 'Ada (Guide)'),
    sign: text('Placa de dicas', 'Hint sign'),
    chest: text('Baú diário · 10 moedas', 'Daily chest · 10 coins'),
    boss: text('Fenda das Sombras', 'Shadow Rift'),
    portal: text('Descer para a arena multiplayer', 'Go down to the multiplayer arena'),
  };

  return (
    <div className="adventure adventure-world">
      <header className="ad-page-heading">
        <button
          type="button"
          className="ad-back-button"
          aria-label={text('Voltar para a tela inicial', 'Back to the home screen')}
          tabIndex={-1}
        >
          <ArrowLeft size={22} />
        </button>
        <div className="ad-heading-text">
          <h1>{text('Meu Mundinho', 'My World')}</h1>
        </div>
        <button
          type="button"
          className="ad-battle-sound"
          aria-label={text('Silenciar sons do jogo', 'Mute game sounds')}
          tabIndex={-1}
        >
          <Volume2 size={19} />
        </button>
      </header>
      <div className="world-shell" data-area="forest">
        <div
          ref={viewport}
          className="world-viewport"
          style={{
            backgroundImage: `url(${adventureAsset('blue-forest-fringe.png', ASSET_BASE)})`,
          }}
          aria-label={text(
            'Mundinho RPG. Mova-se com WASD ou setas e aperte E ou Espaço para interagir.',
            'Mundinho RPG. Move with WASD or the arrow keys and press E or Space to interact.'
          )}
        >
          <div className="world-top-hud">
            <div className="world-hud-left">
              <button
                type="button"
                tabIndex={-1}
                className="world-hud-btn"
                aria-label={text('Diálogo', 'Dialogue')}
              >
                <MessageSquare size={20} />
              </button>
              <button
                type="button"
                tabIndex={-1}
                className="world-hud-btn"
                aria-label={text('Visualizar mapa completo', 'View full map')}
              >
                <MapIcon size={20} />
              </button>
            </div>
            <div className="world-hud-right">
              <button
                type="button"
                tabIndex={-1}
                className="world-hud-btn"
                aria-label={text('Guia de programação', 'Programming guide')}
              >
                <BookOpen size={20} />
              </button>
              <button
                type="button"
                tabIndex={-1}
                className="world-hud-btn"
                aria-label={text('Abrir inventário', 'Open inventory')}
              >
                <Backpack size={20} />
              </button>
            </div>
          </div>

          <motion.div
            className="world-map"
            inert={dialogue}
            style={{
              width: WORLD.width,
              height: WORLD.height,
              transform: camera,
              backgroundImage: `url(${adventureAsset('blue-meadow.png', ASSET_BASE)})`,
            }}
          >
            {SCENERY.objects.map((object) => (
              <div
                key={object.id}
                className="world-scenery"
                data-scenery={object.id}
                aria-hidden="true"
                style={{
                  left: object.x,
                  top: object.y,
                  width: SCENERY.width,
                  height: SCENERY.height,
                  zIndex: worldDepth(object.depth),
                  backgroundImage: `url(${adventureAsset('blue-grove.png', ASSET_BASE)})`,
                  backgroundSize: `${SCENERY.width * SCENERY.columns}px ${SCENERY.height * SCENERY.rows}px`,
                  backgroundPosition: `${-(object.frame % SCENERY.columns) * SCENERY.width}px ${-Math.floor(object.frame / SCENERY.columns) * SCENERY.height}px`,
                }}
              />
            ))}
            {ROCKS.objects.map((object) => (
              <div
                key={object.id}
                className="world-scenery"
                data-scenery={object.id}
                aria-hidden="true"
                style={{
                  left: object.x,
                  top: object.y,
                  width: ROCKS.width,
                  height: ROCKS.height,
                  zIndex: worldDepth(object.depth),
                  backgroundImage: `url(${adventureAsset('blue-rocks.png', ASSET_BASE)})`,
                  backgroundSize: `${ROCKS.width * ROCKS.columns}px ${ROCKS.height}px`,
                  backgroundPosition: `${-object.frame * ROCKS.width}px 0px`,
                }}
              />
            ))}
            {CREATURES.map((creature, index) => (
              <HabitatSprite
                key={creature.id}
                x={creature.x}
                y={creature.y}
                variant={index}
                assetBase={ASSET_BASE}
              />
            ))}
            {CREATURES.map((creature) => {
              const challengeable = canChallengeCreature(playerLevel, creature.level);
              return (
                <div
                  key={creature.id}
                  className="world-entity world-habitat is-visible"
                  style={{ left: creature.x, top: creature.y, zIndex: worldDepth(creature.y) }}
                >
                  <span className={`world-creature-level ${challengeable ? '' : 'is-locked'}`}>
                    <span className="world-creature-label">
                      <span>
                        {text('Nv.', 'Lv.')} {creature.level}
                      </span>
                      {!challengeable && <span>{text('Bloqueado', 'Locked')}</span>}
                    </span>
                    <PixelMeter value={100} label={creature.name} compact />
                  </span>
                  <span className="world-creature-burrow">
                    <PixelCreature color={creature.color} kind={creature.id} />
                  </span>
                </div>
              );
            })}
            {WORLD_OBJECTS.map((object) => (
              <button
                type="button"
                key={object.id}
                aria-label={objectLabel[object.id]}
                className="world-entity world-object"
                data-object={object.id}
                style={{
                  left: object.x,
                  top: object.y,
                  zIndex:
                    object.id === 'portal' || object.id === 'boss'
                      ? GROUND_DEPTH
                      : worldDepth(object.y),
                }}
                tabIndex={-1}
              >
                <span className="world-entity-badge">{objectLabel[object.id]}</span>
                {object.id === 'guide' ? (
                  <AdaSprite assetBase={ASSET_BASE} />
                ) : (
                  <WorldPropSprite
                    kind={
                      object.id === 'boss'
                        ? 'boss-rift'
                        : object.id === 'portal'
                          ? 'portal-hole'
                          : object.id === 'chest'
                            ? 'chest'
                            : 'signpost'
                    }
                    assetBase={ASSET_BASE}
                    chestState="closed"
                  />
                )}
              </button>
            ))}
            <motion.div className="absolute left-0 top-0" style={{ x, y, zIndex: depth }}>
              <div className="world-entity world-player" data-testid="demo-world-player">
                <span className="world-player-name">{username}</span>
                <PixelAvatar avatar={avatar} direction={direction} walking={walking} />
              </div>
            </motion.div>
          </motion.div>

          {dialogue && (
            <motion.section
              role="dialog"
              aria-label="Ada"
              className="world-dialogue-panel has-portrait"
              data-testid="demo-world-dialogue"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <div className="world-dialogue-face">
                <AdaPortrait assetBase={ASSET_BASE} />
              </div>
              <div className="world-dialogue-copy">
                <h2 className="world-dialogue-name">Ada</h2>
                <p className="world-dialogue-text">
                  {text(
                    `Oi, ${username}! Sou a Ada. Cada erro é uma pista para a próxima tentativa. Sobre o que vamos conversar?`,
                    `Hi, ${username}! I'm Ada. Every mistake is a clue for the next try. What shall we talk about?`
                  )}
                </p>
                <div className="world-dialogue-actions" data-choices="true">
                  <button type="button" tabIndex={-1}>
                    {text('Quem é você?', 'Who are you?')}
                  </button>
                  <button type="button" tabIndex={-1}>
                    {text('Como enfrento os bugs?', 'How do I fight the bugs?')}
                  </button>
                  <button type="button" tabIndex={-1}>
                    {text('Quero mudar meu visual.', 'I want to change my look.')}
                  </button>
                  <button type="button" tabIndex={-1}>
                    {text('O que há nesta clareira?', 'What is in this clearing?')}
                  </button>
                </div>
              </div>
              <button
                type="button"
                tabIndex={-1}
                aria-label={text('Fechar diálogo', 'Close dialogue')}
                className="world-dialogue-close"
              >
                <X size={20} />
              </button>
            </motion.section>
          )}

          <div className="world-controls" hidden={dialogue}>
            <TouchStick onMove={noop} />
            <button
              type="button"
              className={`world-action-sword ${atGuide ? 'is-target' : ''}`}
              aria-label={text('Interagir', 'Interact')}
              tabIndex={-1}
            >
              <Swords size={28} />
              {atGuide && (
                <span className="world-action-label">{text('Interagir', 'Interact')}</span>
              )}
            </button>
          </div>
        </div>

        <div className="world-hint-footer">
          <p>
            {text(
              'WASD ou setas para mover · Espaço / E para ação · Criaturas iniciam batalhas educativas.',
              'WASD or arrows to move · Space / E to act · Creatures start educational battles.'
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
